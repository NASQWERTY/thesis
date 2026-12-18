# Guion de la demo de diciembre: el voto directo anula la delegación

Una cuestión de punta a punta en Arbitrum Sepolia: una reparación mecánica con tres ofertas.
Muestra que **un miembro que delegó su voto puede votar directo en una cuestión**. Su voto
reemplaza a la delegación solo en esa cuestión, y en este caso **da vuelta el resultado**.

- Contrato: `0x6DAAb6C81C0a59a32E790C41EC0e6d4eB5822de2`
  ([Arbiscan](https://sepolia.arbiscan.io/address/0x6DAAb6C81C0a59a32E790C41EC0e6d4eB5822de2))
- Va a ser la **cuestión #6** (las cinco primeras son de la demo de noviembre).
- Plazos: **10 min de ofertas** desde que se crea la cuestión y después **15 min de votación**.
- Padrón: **9 miembros** con peso 1 (se sumó T3-3C Oscar Secchi). Quórum del 50 %: **5 de 9**.
- Uso de la tesorería: techo de **0,001 ETH**. Se pagan 0,0006 ETH y vuelven 0,0004 ETH. La
  tesorería pasa de 0,009 a 0,0084 ETH.
- Propuestas en PDF: `propuestas/`. Se regeneran con
  `node docs/demo/demo-diciembre/make-proposals.mjs`. La fecha de los PDF es el 18/12/2026; si
  se graba otro día, cambiarla en `make-proposals.mjs` y volver a generarlos.

## La historia

Se apoya en dos delegaciones que siguen activas desde noviembre:

- **T1-3C Carla Ruiz** delegó en **T1-2B Bruno Díaz**.
- **T2-3C Facundo López** delegó en **T2-2B Elena Sosa**.

Bruno y Elena prefieren la bomba nueva de Ascensores Andinos. Carla prefiere la reparación de
Electricidad Serrana, que cuesta menos. Por eso **vota directo**. Su voto cuenta para Electricidad, y
Bruno pasa a contar 1 en lugar de 2:

| | Ascensores > Electricidad | Electricidad > Ascensores | Ganador |
|---|---|---|---|
| **Carla vota directo** (lo que se graba) | Bruno 1 + Elena 2 = **3** | Carla + Ana + Diego + Oscar = **4** | **Electricidad Serrana** |
| Si Carla no votara | Bruno 2 + Elena 2 = **4** | Ana + Diego + Oscar = **3** | Ascensores Andinos |

En los dos casos se expresan 7 de 9 votos, por encima del quórum. Pinturas del Sur pierde con
las dos y «Rechazar todas» pierde con todas.

---

## 0. Preparación

1. **Delegaciones:** comprobar que siguen como arriba y que **nadie más delegó**, en especial
   Oscar. Hay que hacerlo antes de crear la cuestión, porque la cuestión toma el padrón y las delegaciones del
   momento en que se crea.

   ```sh
   cd simulator
   npm run sim -- list --network sepolia    # Carla → Bruno, Facundo → Elena; Bruno y Elena reciben 1
   ```

2. En la PC: uploader (`uploader/`, `npm start`), portal (`supplier-portal/`, `npm run dev`), app
   (`mobile/`, `npm start`). Si hace falta, reflejar el teléfono con
   `scrcpy --stay-awake --max-size 1280`.
3. App: **Mi cuenta → Red → Arbitrum Sepolia**.
4. MetaMask: las cuentas de los 3 proveedores importadas, con la red Arbitrum Sepolia.
5. QR de los miembros a mano: `qr.sepolia.html`. Si no está, se puede pegar la clave privada.

---

## 1. Plantear — app, como **T3-3C Oscar Secchi**

Antes, mostrar **Mi cuenta**: Oscar está habilitado en el padrón y la tesorería tiene saldo libre.

- Título: `Reparación de la bomba presurizadora de agua`
- Descripción: `La bomba que da presión de agua a los pisos altos hace ruido, pierde agua por el
  sello y se corta sola. Se pide repararla o reemplazarla y dejarla funcionando.`
- Rubro: **Mantenimiento** · Techo: `0.001`

Después, mostrar la cuestión #6 «Recibiendo ofertas» y, en Mi cuenta, el techo reservado.

## 2. Ofertar — portal de proveedores, dentro de los 10 minutos

| Proveedor | Monto | PDF | Qué ofrece |
|---|---|---|---|
| Electricidad Serrana | `0.0006` | `bomba-electricidad-serrana.pdf` | Reparar: rebobinado, sello, rodamientos y presostato |
| Ascensores Andinos SRL | `0.00095` | `bomba-ascensores-andinos.pdf` | Bomba nueva con variador y tanque, 24 meses de garantía |
| Pinturas del Sur SA | `0.0008` | `bomba-pinturas-del-sur.pdf` | Reparación parcial y pintura de la sala de bombas |

En la app, mostrar el detalle con las tres ofertas y abrir una («Ver propuesta»).

*(corte: fin del período de ofertas)*

## 3. Votar — app, cuando la cuestión diga «En votación»

| Miembro | Orden | Cuenta |
|---|---|---|
| T1-2B Bruno Díaz | Ascensores > Electricidad > Pinturas > Rechazar todas | 1 (Carla votó directo) |
| T2-2B Elena Sosa | Ascensores > Electricidad > Pinturas > Rechazar todas | 2 (Facundo le delegó y no vota) |
| **T1-3C Carla Ruiz** | **Electricidad > Ascensores > Pinturas > Rechazar todas** | 1, **voto directo** |
| T1-1A Ana Gómez | Electricidad > Ascensores > Pinturas > Rechazar todas | 1 |
| T2-1A Diego Fernández | Electricidad > Pinturas > Ascensores > Rechazar todas | 1 |
| T3-3C Oscar Secchi | Electricidad > Ascensores > Pinturas > Rechazar todas | 1 |

**No votan:** T2-3C Facundo López (su voto lo lleva Elena), T3-1A Gabriela Torres y T3-2B Hernán
Molina.

Momento central de la grabación, con **Carla**:
1. Pestaña **Delegación**: se ve que su voto está delegado en Bruno.
2. Al abrir la votación, la app avisa que, cuando se creó la cuestión, su voto estaba delegado en
   Bruno, y que si vota directo su voto reemplaza al de Bruno en esta cuestión.
3. Ordenar y confirmar. La delegación sigue vigente para las próximas cuestiones.

Conviene votar primero con Bruno, así se ve que Carla vota después de su delegado y su voto
igual vale. Al votar, Bruno ve «Un miembro le delegó su voto: su boleta también suma ese peso,
salvo el de quien vote directamente». Es el otro lado del mismo mecanismo.

*(corte: fin del período de votación)*

## 4. Cerrar — app, detalle de la cuestión: **Cerrar cuestión**

Resultado: **Adjudicada a Electricidad Serrana**, con 7 de 9 expresados. Explicar que sin el voto
de Carla habría ganado Ascensores Andinos (ver la tabla de «La historia»).

## 5. Pagar — **Ejecutar pago**

«Adjudicada y pagada»: 0,0006 ETH a Electricidad Serrana y 0,0004 ETH de vuelta a la tesorería.
Mostrar «Pagada a su cuenta» en el portal y la tesorería en Mi cuenta (0,0084 ETH).

## 6. El rastro — terminal

```sh
cd simulator
npm run sim -- history --network sepolia --issue 6   # la cuestión completa, con los CID de IPFS
npm run sim -- list --network sepolia                # la delegación de Carla sigue vigente
```

En Arbiscan, abrir la transacción del pago.

---

## Si algo sale distinto

| Situación | Qué pasa |
|---|---|
| Bruno o Elena no llegan a votar | Electricidad gana igual, siempre que haya 5 votos expresados |
| Carla no llega a votar | Gana Ascensores Andinos: se pierde el punto de la demo. Repetir con una cuestión nueva |
| Menos de 5 votos expresados | Se cierra sin adjudicar, sin quórum, y la reserva vuelve a la tesorería |
| Alguien cambió una delegación antes de crear la cuestión | Recalcular con la tabla de «La historia» antes de votar |
