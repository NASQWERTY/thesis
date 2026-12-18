import { readFile } from "node:fs/promises";
import {
  Contract,
  HDNodeWallet,
  JsonRpcProvider,
  Mnemonic,
  Wallet,
  type ContractEventName,
  type EventLog,
  type Log,
} from "ethers";
import { UserError } from "./errors.ts";

export type NetworkName = "local" | "sepolia";

export interface Deployment {
  address: string;
  chainId: number;
  registrar: string;
  deployBlock: number;
  params: { quorumPercent: number; biddingPeriod: number; votingPeriod: number };
  abi: unknown[];
}

// Public, well-known mnemonic of the Hardhat local chain. Never use it outside it.
const HARDHAT_MNEMONIC = Mnemonic.fromPhrase("test test test test test test test test test test test junk");

export function hardhatAccount(index: number): HDNodeWallet {
  return HDNodeWallet.fromMnemonic(HARDHAT_MNEMONIC, `m/44'/60'/0'/0/${index}`);
}

try {
  process.loadEnvFile(new URL("../../.env", import.meta.url));
} catch {
  // No .env: fine for the local chain.
}

function requiredEnv(name: string): string {
  const value = process.env[name];
  if (!value) throw new UserError(`Falta ${name} en el .env de la raíz del repo`);
  return value;
}

const NETWORKS = {
  local: {
    chainId: 31337,
    rpcUrl: () => process.env.LOCAL_RPC_URL || "http://127.0.0.1:8545",
    registrarKey: () => hardhatAccount(0).privateKey,
    hint: "¿está corriendo `npm run node` en contracts/?",
  },
  sepolia: {
    chainId: 421614,
    // Public endpoint (rate-limited) when the .env has none.
    rpcUrl: () => process.env.ARBITRUM_SEPOLIA_RPC_URL || "https://sepolia-rollup.arbitrum.io/rpc",
    registrarKey: () => requiredEnv("DEPLOYER_PRIVATE_KEY"),
    hint: "revise ARBITRUM_SEPOLIA_RPC_URL en el .env",
  },
} as const;

export function dataDir(network: NetworkName): URL {
  return new URL(`../data/${network}/`, import.meta.url);
}

/**
 * `readOnly`: commands that only read (list, history) also run without the registrar's key, so
 * anyone with the repo can inspect the testnet deployment.
 */
export async function connect(network: NetworkName, { readOnly = false } = {}) {
  const cfg = NETWORKS[network];

  let deployment: Deployment;
  try {
    const file = new URL(`../../shared/deployments/${cfg.chainId}.json`, import.meta.url);
    deployment = JSON.parse(await readFile(file, "utf8"));
  } catch {
    throw new UserError(`No hay un deploy para la red ${network}. Ejecute primero el deploy en contracts/.`);
  }

  // cacheTimeout -1: ethers caches identical requests for 250 ms by default, which hands a stale
  // nonce to the second of two back-to-back transactions.
  const provider = new JsonRpcProvider(cfg.rpcUrl(), cfg.chainId, { staticNetwork: true, cacheTimeout: -1 });
  let code: string;
  try {
    code = await provider.getCode(deployment.address);
  } catch {
    provider.destroy();
    throw new UserError(`No se pudo conectar a la red ${network}: ${cfg.hint}`);
  }
  if (code === "0x") {
    provider.destroy();
    throw new UserError(
      `No hay contrato en ${deployment.address}. Si se reinició el nodo local, vuelva a ejecutar \`npm run deploy:local\`.`,
    );
  }

  // Without the key, a random wallet only serves as the contract runner for reads.
  const key = readOnly && network === "sepolia" && !process.env.DEPLOYER_PRIVATE_KEY ? null : cfg.registrarKey();
  const registrar = key ? new Wallet(key, provider) : Wallet.createRandom(provider);
  const gov = new Contract(deployment.address, deployment.abi as never, registrar);
  return { network, provider, registrar, gov, deployment };
}

export type Connection = Awaited<ReturnType<typeof connect>>;

/**
 * `queryFilter` from `fromBlock` to the latest block, in ranges of at most LOG_RANGE blocks.
 * Public RPCs cap the block span of one eth_getLogs call (Arbitrum Sepolia: 10 000 000 blocks,
 * about a month at ~4 blocks per second), so one query from the deployment block stops working
 * once the chain has moved past it.
 */
export const LOG_RANGE = 5_000_000;

export async function queryFilterChunked(
  contract: Contract,
  event: ContractEventName,
  fromBlock: number,
): Promise<Array<EventLog | Log>> {
  const latest = await contract.runner!.provider!.getBlockNumber();
  const logs: Array<EventLog | Log> = [];
  for (let start = fromBlock; start <= latest; start += LOG_RANGE) {
    logs.push(...(await contract.queryFilter(event, start, Math.min(start + LOG_RANGE - 1, latest))));
  }
  return logs;
}
