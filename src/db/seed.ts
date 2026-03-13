import { drizzle } from 'drizzle-orm/neon-http'
import { neon } from '@neondatabase/serverless'
import { eq, sql } from 'drizzle-orm'
import {
  product,
  clients,
  typeCobro,
  category,
  profile,
  tipoIva,
  configuration,
  stateProduct,
  stateOrder,
  stateOrderCodeBar,
  stateUsers,
} from './schema'
import { ArrayProductos } from './storage/products'
import { arrayClient } from './storage/clients'
import 'dotenv/config'

if (!('DATABASE_URL' in process.env))
  throw new Error('DATABASE_URL not found on .env.development')

const client = neon(process.env.DATABASE_URL!)
const db = drizzle(client)

// seteamos las tablas parametricas
const arrayTipoCobro = [
  { id_cobro: 1, typeCobro: 'Efectivo' },
  { id_cobro: 2, typeCobro: 'Cheque' },
  { id_cobro: 3, typeCobro: 'MercadoPago' },
  { id_cobro: 4, typeCobro: 'Transferencia' },
  { id_cobro: 5, typeCobro: 'Bonficacion' },
  { id_cobro: 6, typeCobro: 'Otros' },
]
const arrayConfiguration = [
  { id_configuration: 1, tipoConfiguration: 'venta_frenada', state: false },
]

const arrayStateProduct = [
  { id: 1, state: 'NUEVO ' },
  { id: 2, state: 'CON STOCK' },
  { id: 3, state: 'PENDIENTE INGRESO' },
  { id: 4, state: 'AGOTADO' },
  { id: 5, state: 'SIN STOCK' },
]

const arrayStateUsers = [
  { id_state_users: 1, state: 'ACTIVO' },
  { id_state_users: 2, state: 'PENDIENTE' },
  { id_state_users: 3, state: 'BLOQUEADO' },
  { id_state_users: 4, state: 'Approved' },
]

const arrayStateOrders = [
  { id: 1, state: 'ENTRADA' },
  { id: 3, state: 'BORRADO' },
  { id: 4, state: 'INCOMPLETO' },
  { id: 5, state: 'CONFIRMADO' },
  { id: 6, state: 'AUTORIZADO' },
  { id: 7, state: 'PREPARACION' },
  { id: 9, state: 'FACTURACION' },
  { id: 10, state: 'FINALIZADO' },
  { id: 13, state: 'PENDIENTE ENTREGA' },
  { id: 14, state: 'ENTREGADO' },
  { id: 15, state: 'PENDIENTE INGRESO' },
  { id: 16, state: 'ABIERTO' },
  { id: 17, state: 'SIN CONFIRMAR' },
  { id: 18, state: 'CONFIRMO CLIENTE' },
  { id: 19, state: 'STAND BY' },
  { id: 20, state: 'PREPARACION ACTIVA' },
  { id: 21, state: 'DESARMADO' },
  { id: 22, state: 'PENDIENTE INGRESO IMPRESO' },
  { id: 23, state: 'STAND BY FERIA' },
  { id: 24, state: 'PENDIENTE DE COBRO' },
  { id: 25, state: 'CONSIGNACION' },
]
const arrayStateOrdersCodebar = [
  { id: 1, state: 'ACTIVA' },
  { id: 3, state: 'BORRADO' },
]

const arrayTipoIva = [
  { id: 1, iva: 'Responsable Inscripto', multiplicador: 1 },
  { id: 2, iva: 'Consumidor Final', multiplicador: 1 },
  { id: 3, iva: 'Excento', multiplicador: 1 },
  { id: 4, iva: 'Monotributista', multiplicador: 1 },
]

const arrayProfile = [
  { id_profile: 1, profileType: 'ADMINISTRADOR' },
  { id_profile: 2, profileType: 'VENDEDOR' },
  { id_profile: 3, profileType: 'FACTURADOR' },
  { id_profile: 4, profileType: 'ARMADOR' },
  { id_profile: 5, profileType: 'VENDEDOR_EXTERNO' },
  { id_profile: 6, profileType: 'CLIENTE_USER' },
  { id_profile: 7, profileType: 'CLIENTE_EXTERNO' }
  { id_profile: 8, profileType: 'CATALOGO' },
]
const arrayCategoriasProductos = [
  { id: 0, category: 'SIN CATEGORIA', order_location: 0 },
  { id: 1, category: 'FUENTE AFRICANA', order_location: 1 },
  { id: 2, category: 'FUENTE DICROICA', order_location: 2 },
  { id: 3, category: 'FUENTE GRANDE', order_location: 3 },
  { id: 4, category: 'CUADRO', order_location: 4 },
  { id: 5, category: 'PIEDRAS Y CARACOLES', order_location: 5 },
  { id: 6, category: 'ANIMALES', order_location: 6 },
  { id: 7, category: 'FUENTE BUDA', order_location: 7 },
  { id: 8, category: 'FUENTE CHICA', order_location: 8 },
  { id: 9, category: 'JARDIN ZEN', order_location: 9 },
  { id: 10, category: 'FUENTE GIGANTE', order_location: 10 },
  { id: 11, category: 'FUENTE MEDIANA ', order_location: 11 },
  { id: 12, category: 'FIGURA AFRICANA BEIGE', order_location: 12 },
  { id: 13, category: 'FIGURA AFRICANA BLANCO Y NEGRO', order_location: 13 },
  { id: 14, category: 'FIGURA AFRICANA NACAR', order_location: 14 },
  { id: 15, category: 'FIGURA EXCLUSIVA', order_location: 15 },
  { id: 16, category: 'ACCESORIO', order_location: 16 },
  { id: 17, category: 'FIGURA BUDA NACAR', order_location: 18 },
  { id: 18, category: 'AFRICANA EXCLUSIVA CON LUZ', order_location: 19 },
  { id: 19, category: 'Luces Led Red Fte Gigante', order_location: 20 },
  { id: 20, category: ' RELOJ', order_location: 26 },
  { id: 21, category: 'FANALES EN SET ', order_location: 27 },
  { id: 22, category: 'JARDIN ZEN CEMENTO', order_location: 28 },
  { id: 23, category: 'FIGURA BUDA', order_location: 29 },
  { id: 24, category: 'FANAL', order_location: 31 },
  { id: 25, category: 'VELA', order_location: 32 },
  { id: 26, category: 'LINEA EGIPCIA', order_location: 33 },
  { id: 27, category: 'ELEFANTE', order_location: 34 },
  { id: 28, category: 'CACTUS', order_location: 36 },
  { id: 29, category: 'OBJETOS DE DECORACION', order_location: 37 },
  { id: 30, category: 'VIDRIO', order_location: 39 },
  { id: 31, category: 'NEGRITOS Y GEISHAS', order_location: 38 },
  { id: 32, category: 'MACETA', order_location: 35 },
  { id: 33, category: 'MARROQUI', order_location: 40 },
  { id: 34, category: 'PUF', order_location: 35 },
  { id: 35, category: 'MANTA', order_location: 36 },
  { id: 36, category: 'CANASTAS', order_location: 37 },
  { id: 37, category: 'PUFF', order_location: 38 },
  { id: 38, category: 'ALUMINIO', order_location: 35 },
  { id: 39, category: 'FELPUDO', order_location: 36 },
  { id: 40, category: 'FELPUDO', order_location: 36 },
  { id: 41, category: 'MUEBLES Y OBJETOS', order_location: 37 },
  { id: 42, category: 'FLORES Y PLANTAS ARTIFICIALES', order_location: 30 },
  { id: 43, category: 'FUENTE GANESHA', order_location: 38 },
  { id: 44, category: 'FIGURA CERAMICA', order_location: 18 },
  { id: 45, category: ' VELADORES', order_location: 11 },
]

// ingresar a mano los productos
async function seed_products() {
  const data = []
  for (let i = 0; i < ArrayProductos.length; i++) {
    let estadoActual
    switch (ArrayProductos[i].id_state) {
      case 1:
        estadoActual = 4
        break
      case 2:
        estadoActual = 5
        break
      case 3:
        estadoActual = 1
        break

      case 5:
        estadoActual = 2
        break

      case 6:
        estadoActual = 3
        break

      default:
        estadoActual = ArrayProductos[i].id_state
        break
    }
    if (!ArrayProductos[i].id_state) estadoActual = 4

    data.push({
      id: Number(ArrayProductos[i].id),
      name: ArrayProductos[i].name,
      idState: estadoActual,
      idCategory: ArrayProductos[i].id_category,
      description: ArrayProductos[i].description,
      codeBar: ArrayProductos[i].code_bar,
      avaiable: ArrayProductos[i].avaiable,
      price: ArrayProductos[i].price,
      stock: ArrayProductos[i].stock,
    })
  }
  try {
    // primer paso borro la tabla de productos:
    // hay dos opciones borrando los datos o reseteando la secuencia
    // await db.delete(product)  // clear tables without truncating / resetting ids
    db.execute(sql.raw(`TRUNCATE TABLE ${product} RESTART IDENTITY CASCADE`)) // resetting ids

    // segundo paso reseteo la secuencia de el id.
    //const sequenceName = '"Product_id_seq"'

    // await db.execute(sql`ALTER SEQUENCE ${sequenceName} RESTART WITH 0;`)

    // tercer paso insertar los articulos desde el array.

    const salida = await db.insert(product).values(data)

    // const salida = await db.execute(sql`SELECT nextVal(${sequenceName})`)
    /*const salida = await db.execute(
    sql`SELECT * FROM information_schema.sequences`
  )  
  */
    //const salida = await db.execute(sql`select * from pg_sequences`)

    console.log('Seed done')
  } catch (e) {
    console.log(e)
  }
}

async function seed_tipo_cobro() {
  const data = []
  for (let i = 0; i < arrayTipoCobro.length; i++) {
    data.push({
      idCobro: Number(arrayTipoCobro[i].id_cobro),
      typeCobro: arrayTipoCobro[i].typeCobro,
    })
  }
  try {
    db.execute(sql.raw(`TRUNCATE TABLE ${typeCobro} RESTART IDENTITY CASCADE`)) // resetting ids

    await db.insert(typeCobro).values(data)
    console.log('Seed typeCobro done')
  } catch (e) {
    console.log(e)
  }
}

async function seed_categorias_productos() {
  const data = []
  for (let i = 0; i < arrayCategoriasProductos.length; i++) {
    data.push({
      id: Number(arrayCategoriasProductos[i].id),
      category: arrayCategoriasProductos[i].category,
      orderLocation: Number(arrayCategoriasProductos[i].order_location),
    })
  }
  try {
    db.execute(sql.raw(`TRUNCATE TABLE ${category} RESTART IDENTITY CASCADE`)) // resetting ids

    await db.insert(category).values(data)
    console.log('Seed category done')
  } catch (e) {
    console.log(e)
  }
}

async function seed_Profile() {
  const data = []
  for (let i = 0; i < arrayProfile.length; i++) {
    data.push({
      idProfile: Number(arrayProfile[i].id_profile),
      profileType: arrayProfile[i].profileType,
    })
  }
  try {
    db.execute(sql.raw(`TRUNCATE TABLE ${profile} RESTART IDENTITY CASCADE`)) // resetting ids

    await db.insert(profile).values(data)
    console.log('Seed profile done')
  } catch (e) {
    console.log(e)
  }
}

async function seed_TipoIva() {
  const data = []
  for (let i = 0; i < arrayTipoIva.length; i++) {
    data.push({
      id: Number(arrayTipoIva[i].id),
      iva: arrayTipoIva[i].iva,
      multiplicador: arrayTipoIva[i].multiplicador,
    })
  }
  try {
    db.execute(sql.raw(`TRUNCATE TABLE ${tipoIva} RESTART IDENTITY CASCADE`)) // resetting ids

    await db.insert(tipoIva).values(data)
    console.log('Seed typeCobro done')
  } catch (e) {
    console.log(e)
  }
}

async function seed_stateUsers() {
  const data = []
  for (let i = 0; i < arrayStateUsers.length; i++) {
    data.push({
      id_state_users: Number(arrayStateUsers[i].id_state_users),
      state: arrayStateUsers[i].state,
    })
  }
  try {
    db.execute(sql.raw(`TRUNCATE TABLE ${stateUsers} RESTART IDENTITY CASCADE`)) // resetting ids

    await db.insert(stateUsers).values(data)
    console.log('Seed category done')
  } catch (e) {
    console.log(e)
  }
}

async function seed_stateOrders() {
  const data = []
  for (let i = 0; i < arrayStateOrders.length; i++) {
    data.push({
      id: Number(arrayStateOrders[i].id),
      state: arrayStateOrders[i].state,
    })
  }
  try {
    db.execute(sql.raw(`TRUNCATE TABLE ${stateOrder} RESTART IDENTITY CASCADE`)) // resetting ids

    await db.insert(stateOrder).values(data)
    console.log('Seed category done')
  } catch (e) {
    console.log(e)
  }
}

async function seed_stateOrderCodebar() {
  const data = []
  for (let i = 0; i < arrayStateOrdersCodebar.length; i++) {
    data.push({
      idStateOrderCodeBar: Number(arrayStateOrdersCodebar[i].id),
      state: arrayStateOrdersCodebar[i].state,
    })
  }
  try {
    db.execute(
      sql.raw(`TRUNCATE TABLE ${stateOrderCodeBar} RESTART IDENTITY CASCADE`)
    ) // resetting ids

    await db.insert(stateOrderCodeBar).values(data)
    console.log('Seed category done')
  } catch (e) {
    console.log(e)
  }
}

async function seed_stateProduct() {
  const data = []
  for (let i = 0; i < arrayStateProduct.length; i++) {
    data.push({
      id: Number(arrayStateProduct[i].id),
      state: arrayStateProduct[i].state,
    })
  }
  try {
    db.execute(
      sql.raw(`TRUNCATE TABLE ${stateProduct} RESTART IDENTITY CASCADE`)
    ) // resetting ids

    await db.insert(stateProduct).values(data)
    console.log('Seed category done')
  } catch (e) {
    console.log(e)
  }
}

async function seed_configuration() {
  const data = []
  for (let i = 0; i < arrayConfiguration.length; i++) {
    data.push({
      id_configuration: Number(arrayConfiguration[i].id_configuration),
      tipoConfig: arrayConfiguration[i].tipoConfiguration,
      state: arrayConfiguration[i].state,
    })
  }
  try {
    db.execute(
      sql.raw(`TRUNCATE TABLE ${configuration} RESTART IDENTITY CASCADE`)
    ) // resetting ids

    await db.insert(configuration).values(data)
    console.log('Seed category done')
  } catch (e) {
    console.log(e)
  }
}

async function seed_tablas_parametricas() {
  await seed_tipo_cobro()
  await seed_categorias_productos()
  await seed_Profile()
  await seed_TipoIva()
  await seed_stateUsers()
  await seed_stateOrders()
  await seed_stateOrderCodebar()
  await seed_stateProduct()
  await seed_configuration()
}
// ingresar a mano los clientes
async function seed_client() {
  try {
    console.log('Truncando tabla...')
    // Alternativa más directa usando sql con template literals
    await db.execute(sql`TRUNCATE TABLE ${clients} RESTART IDENTITY CASCADE`)
    console.log('Tabla truncada exitosamente')

    // Insertar los clientes uno por uno para evitar duplicados
    for (let i = 0; i < arrayClient.length; i++) {
      const existing = await db
        .select()
        .from(clients)
        .where(eq(clients.cuit, arrayClient[i].cuit))
        .limit(1)

      if (existing.length === 0) {
        await db.insert(clients).values({
          idClient: Number(arrayClient[i].idClient),
          userName: arrayClient[i].userName,
          nameStore: arrayClient[i].nameStore,
          idIva: arrayClient[i].idIva,
          cuit: arrayClient[i].cuit,
          province: arrayClient[i].province,
          city: arrayClient[i].city,
          phone: arrayClient[i].phone,
          adress: arrayClient[i].adress,
          email: arrayClient[i].email,
          expresso: arrayClient[i].expresso,
          fechaIngreso: arrayClient[i]?.fechaIngreso
            ? arrayClient[i].fechaIngreso
            : new Date(),
          adressShipping: arrayClient[i].adress,
        })
        console.log(`✅ Cliente insertado: ${arrayClient[i].nameStore}`)
      } else {
        console.log(
          `⏭️ Cliente ya existe, se omite: ${arrayClient[i].nameStore}`
        )
      }
    }
    console.log('Seed de clientes completado')
  } catch (e) {
    console.log('Error en seed_client:', e)
    throw e // Re-lanzar el error para que se maneje en main()
  }
}

async function seed_client_new() {
  try {
    const response = await fetch(
      'http://104.131.18.172:8080/almazen_alfa/client'
    )

    // Check if the response is OK (status code 200-299)
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    // Parse the JSON data
    const listadoClientes = await response.json()
    if (listadoClientes.length > 0) {
      console.log('Truncando tabla...')
      // Alternativa más directa usando sql con template literals
      await db.execute(sql`TRUNCATE TABLE ${clients} RESTART IDENTITY CASCADE`)
      console.log('Tabla truncada exitosamente')

      let arraySucio = []
      // Insertar los clientes uno por uno para evitar duplicados
      for (let i = 0; i < listadoClientes.length; i++) {
        /* const existing = await db
        .select()
        .from(clients)
        .where(eq(clients.cuit, listadoClientes[i].cuit))
        .limit(1)

*/
        /*
        {"province": "RESISTENCIA", 
        "city": "CHACO",
         "id_pago": 0, 
         "commercial_name": "MECHALI CARLOS ROBERTO",
          "name": "MECHALI CARLOS ROBERTO", 
          "cuit": "20108828987",
           "mail": "mechali@arnet.com.ar", 
           "fecha_cliente": null, 
           "phone": "(03722)424151   /  15218080", 
           "expresso": "", "pendiente": null, 
           "address": "ARTURO FRONDIZI 223", 
           "observacion": "", 
           "business_name": "MECHALI CARLOS ROBERTO",
            "id": 1, 
            "iva": ""*/

        let id_Iva = 0

        /* Responsables inscriptos */
        if (listadoClientes[i].iva === 'Responsable Inscripto') id_Iva = 1
        if (listadoClientes[i].iva === 'RESPONSABLE INSCRIPTO') id_Iva = 1
        if (listadoClientes[i].iva === 'factura b') id_Iva = 2
        if (listadoClientes[i].iva === '1') id_Iva = 1
        if (listadoClientes[i].iva === '11') id_Iva = 1
        if (listadoClientes[i].iva === '11111111') id_Iva = 1
        if (listadoClientes[i].iva === '20-14318738-2 RI') id_Iva = 1
        if (listadoClientes[i].iva === '1 ') id_Iva = 1
        if (listadoClientes[i].iva === '1  ') id_Iva = 1
        if (listadoClientes[i].iva === 'a') id_Iva = 1
        if (listadoClientes[i].iva === '') id_Iva = 1
        if (listadoClientes[i].iva === 'null') id_Iva = 1
        if (listadoClientes[i].iva === 'resp. inscripto') id_Iva = 1
        if (listadoClientes[i].iva === 'responsable inscripto') id_Iva = 1
        if (listadoClientes[i].iva === 'Resp. Insc.') id_Iva = 1
        if (listadoClientes[i].iva === 'RESPONSABLE') id_Iva = 1
        if (listadoClientes[i].iva === 'inscripto') id_Iva = 1
        if (listadoClientes[i].iva === 'Resp Insc.') id_Iva = 1
        if (listadoClientes[i].iva === 'R.I.') id_Iva = 1
        if (listadoClientes[i].iva === 'ri') id_Iva = 1
        if (listadoClientes[i].iva === 'Resp. Inscripto') id_Iva = 1
        if (listadoClientes[i].iva === 'responsable incripto') id_Iva = 1
        if (listadoClientes[i].iva === 'INSCRPTO') id_Iva = 1
        if (listadoClientes[i].iva === 'r. inscripto ') id_Iva = 1
        if (listadoClientes[i].iva === 'FACTURA A ( resp inscripto) ay')
          id_Iva = 1
        if (listadoClientes[i].iva === 'factura a    ') id_Iva = 1
        if (listadoClientes[i].iva === 'r.i') id_Iva = 1
        if (listadoClientes[i].iva === 'RI NUEVO CAMBIO AHIORA') id_Iva = 1
        if (listadoClientes[i].iva === 'r i') id_Iva = 1
        if (listadoClientes[i].iva === 'rep ins ') id_Iva = 1
        if (listadoClientes[i].iva === 'resp inscripto') id_Iva = 1
        if (listadoClientes[i].iva === 'resp.ins') id_Iva = 1
        if (listadoClientes[i].iva === 'resp insc ') id_Iva = 1
        if (listadoClientes[i].iva === 'RESP INSCRIPTO') id_Iva = 1
        if (listadoClientes[i].iva === 'responsable inscripto ') id_Iva = 1
        if (listadoClientes[i].iva === 'respnsable insccripto') id_Iva = 1
        if (listadoClientes[i].iva === 'inscripto ') id_Iva = 1
        if (listadoClientes[i].iva === 'responsaable inscripto') id_Iva = 1
        if (listadoClientes[i].iva === 'inc') id_Iva = 1
        if (listadoClientes[i].iva === 'factura a') id_Iva = 1
        if (listadoClientes[i].iva === 'Responsable inc') id_Iva = 1
        if (listadoClientes[i].iva === 'resp. insc.') id_Iva = 1
        if (listadoClientes[i].iva === 'Responsable inscripto ') id_Iva = 1
        if (listadoClientes[i].iva === 'ins') id_Iva = 1
        if (listadoClientes[i].iva === 'res insc') id_Iva = 1
        if (listadoClientes[i].iva === 'Inscrito\n') id_Iva = 1
        if (listadoClientes[i].iva === 'r\nRI') id_Iva = 1
        if (listadoClientes[i].iva === 'RESP INSCRIO') id_Iva = 1
        if (listadoClientes[i].iva === 'inscription') id_Iva = 1
        if (listadoClientes[i].iva === 'INCRIPTO') id_Iva = 1
        if (listadoClientes[i].iva === 'INSCRIPTO') id_Iva = 1
        if (listadoClientes[i].iva === 'resp.ins ') id_Iva = 1
        if (listadoClientes[i].iva === '---------') id_Iva = 1
        if (listadoClientes[i].iva === 'insc') id_Iva = 1
        if (listadoClientes[i].iva === '11111111111') id_Iva = 1
        if (listadoClientes[i].iva === '11111') id_Iva = 1
        if (listadoClientes[i].iva === '27-20209809-1') id_Iva = 1
        if (listadoClientes[i].iva === '30-71508085-7') id_Iva = 1
        if (listadoClientes[i].iva === '27161381948') id_Iva = 1
        if (listadoClientes[i].iva === '30-70704026-9') id_Iva = 1
        if (listadoClientes[i].iva === '20-32623850-4') id_Iva = 1
        if (listadoClientes[i].iva === 'A CONFIRMAR') id_Iva = 1
        if (listadoClientes[i].iva === 'dc') id_Iva = 1
        if (listadoClientes[i].iva === 'l') id_Iva = 1
        if (listadoClientes[i].iva === 'rp') id_Iva = 1
        if (listadoClientes[i].iva === '01') id_Iva = 1
        if (listadoClientes[i].iva === '2') id_Iva = 1
        if (listadoClientes[i].iva === '2222') id_Iva = 1
        if (listadoClientes[i].iva === 'ff') id_Iva = 1
        if (listadoClientes[i].iva === 'resp inscrip') id_Iva = 1
        if (listadoClientes[i].iva === '33050605 dni') id_Iva = 1
        if (listadoClientes[i].iva === 'si ') id_Iva = 1
        if (listadoClientes[i].iva === 'g') id_Iva = 1
        if (listadoClientes[i].iva === 'si') id_Iva = 1
        if (listadoClientes[i].iva === 'FFFFFFFFF') id_Iva = 1
        if (listadoClientes[i].iva === 'X') id_Iva = 1
        if (listadoClientes[i].iva === 'h') id_Iva = 1
        if (listadoClientes[i].iva === 'r') id_Iva = 1
        if (listadoClientes[i].iva === 'resp ins ') id_Iva = 1
        if (listadoClientes[i].iva === 'inscrip') id_Iva = 1
        if (listadoClientes[i].iva === 'inscripta') id_Iva = 1
        if (listadoClientes[i].iva === 'resp insc') id_Iva = 1
        if (listadoClientes[i].iva === 'escrita') id_Iva = 1
        if (listadoClientes[i].iva === 'responsable') id_Iva = 1
        if (listadoClientes[i].iva === 'respinsable') id_Iva = 1
        if (listadoClientes[i].iva === 'Responsable inscripto') id_Iva = 1
        if (listadoClientes[i].iva === 'Responsable Inscrito') id_Iva = 1
        if (listadoClientes[i].iva === 'f') id_Iva = 1
        if (listadoClientes[i].iva === 'v') id_Iva = 1
        if (listadoClientes[i].iva === 'q') id_Iva = 1
        if (listadoClientes[i].iva === 'n') id_Iva = 1
        if (listadoClientes[i].iva === 'c') id_Iva = 1
        if (listadoClientes[i].iva === '?') id_Iva = 1
        if (listadoClientes[i].iva === '-') id_Iva = 1
        if (listadoClientes[i].iva === 's') id_Iva = 1
        if (listadoClientes[i].iva === 'S') id_Iva = 1
        if (listadoClientes[i].iva === ',') id_Iva = 1
        if (listadoClientes[i].iva === 'ee') id_Iva = 1
        if (listadoClientes[i].iva === 'j') id_Iva = 1
        if (listadoClientes[i].iva === 'res') id_Iva = 1
        if (listadoClientes[i].iva === 'FACTURA A ') id_Iva = 1
        if (listadoClientes[i].iva === 'aaa') id_Iva = 1
        if (listadoClientes[i].iva === 'Resp. Inscripto Factura A') id_Iva = 1
        if (listadoClientes[i].iva === '20215795137') id_Iva = 1
        if (listadoClientes[i].iva === 'inscrpto') id_Iva = 1
        if (listadoClientes[i].iva === 'resp insp') id_Iva = 1
        if (listadoClientes[i].iva === 'RESPONSABLE ') id_Iva = 1
        if (listadoClientes[i].iva === '30710162235') id_Iva = 1
        if (listadoClientes[i].iva === 'impns') id_Iva = 1
        if (listadoClientes[i].iva === '*') id_Iva = 1
        if (listadoClientes[i].iva === 'o') id_Iva = 1
        if (listadoClientes[i].iva === '.') id_Iva = 1
        if (listadoClientes[i].iva === 'RESP') id_Iva = 1
        if (listadoClientes[i].iva === 'Inscripto') id_Iva = 1
        if (listadoClientes[i].iva === 'responsable ') id_Iva = 1
        if (listadoClientes[i].iva === 'resp') id_Iva = 1
        if (listadoClientes[i].iva === 'x') id_Iva = 1
        if (listadoClientes[i].iva === 'Ri') id_Iva = 1
        if (listadoClientes[i].iva === 'RI ') id_Iva = 1
        if (listadoClientes[i].iva === 'i') id_Iva = 1
        if (listadoClientes[i].iva === 'irresponsable inscripto') id_Iva = 1
        if (listadoClientes[i].iva === '.RESPONSABLE INSCRIPTA') id_Iva = 1
        if (listadoClientes[i].iva === 'Responsible inscripta') id_Iva = 1
        if (listadoClientes[i].iva === 'resp inc') id_Iva = 1
        if (listadoClientes[i].iva === 'resp inscripto ') id_Iva = 1
        if (listadoClientes[i].iva === 'res ins') id_Iva = 1
        if (listadoClientes[i].iva === 'RESPONSABLE INSCRIPTO1') id_Iva = 1
        if (listadoClientes[i].iva === 'resp imscripto') id_Iva = 1
        if (listadoClientes[i].iva === 'responsable inscripcito') id_Iva = 1
        if (listadoClientes[i].iva === 'FACT A RESPONSABLE') id_Iva = 1
        if (listadoClientes[i].iva === 'RESPONSABLE INSCRUIPTO') id_Iva = 1
        if (listadoClientes[i].iva === '20-27216796-7') id_Iva = 1
        if (listadoClientes[i].iva === '3402523767') id_Iva = 1
        if (listadoClientes[i].iva === 'FAC A') id_Iva = 1
        if (listadoClientes[i].iva === 'remito con iva') id_Iva = 1
        if (listadoClientes[i].iva === 'REMITO CON IVA') id_Iva = 1
        if (listadoClientes[i].iva === 'MT') id_Iva = 4
        if (listadoClientes[i].iva === 'MTB') id_Iva = 4
        if (listadoClientes[i].iva === 'R I') id_Iva = 1
        if (listadoClientes[i].iva === 'RI') id_Iva = 1
        if (listadoClientes[i].iva === 'in') id_Iva = 1
        if (listadoClientes[i].iva === 'inscp') id_Iva = 1
        if (listadoClientes[i].iva === 'insp') id_Iva = 1
        if (listadoClientes[i].iva === 'INSCP') id_Iva = 1
        if (listadoClientes[i].iva === 'resp incripto') id_Iva = 1
        if (listadoClientes[i].iva === '27321435209') id_Iva = 1
        if (listadoClientes[i].iva === 'inscr') id_Iva = 1
        if (listadoClientes[i].iva === 'Factura A responsable inscript')
          id_Iva = 1
        if (listadoClientes[i].iva === 'res ims') id_Iva = 1
        if (listadoClientes[i].iva === '30-70950637-0') id_Iva = 1
        if (listadoClientes[i].iva === '23047069459') id_Iva = 1
        if (listadoClientes[i].iva === 'zx') id_Iva = 1
        if (listadoClientes[i].iva === 'qq') id_Iva = 1
        if (listadoClientes[i].iva === 'd') id_Iva = 1
        if (listadoClientes[i].iva === 'cordoba') id_Iva = 1
        if (listadoClientes[i].iva === 'resp inscrip a') id_Iva = 1
        if (listadoClientes[i].iva === 'responsable insc') id_Iva = 1
        if (listadoClientes[i].iva === 'incripto') id_Iva = 1
        if (listadoClientes[i].iva === 'RESPONSABLIE INSCRIPTO') id_Iva = 1
        if (listadoClientes[i].iva === 'fac a') id_Iva = 1
        if (listadoClientes[i].iva === 'inscp ') id_Iva = 1
        if (listadoClientes[i].iva === 'RES') id_Iva = 1
        if (listadoClientes[i].iva === 'incsp') id_Iva = 1
        if (listadoClientes[i].iva === 'resp ins') id_Iva = 1
        if (listadoClientes[i].iva === 'Factura a') id_Iva = 1
        if (listadoClientes[i].iva === '20961820856 res ') id_Iva = 1
        if (listadoClientes[i].iva === 'resp ins') id_Iva = 1
        if (listadoClientes[i].iva === 'fact a') id_Iva = 1
        if (listadoClientes[i].iva === 'Factura A') id_Iva = 1
        if (listadoClientes[i].iva === ' .') id_Iva = 1
        if (listadoClientes[i].iva === 'respomsable') id_Iva = 1
        if (listadoClientes[i].iva === 'responsible inscripto') id_Iva = 1
        if (listadoClientes[i].iva === 'incrpto') id_Iva = 1
        if (listadoClientes[i].iva === 'reposable INSCRIPTO') id_Iva = 1
        if (listadoClientes[i].iva === 'responsable incripto ') id_Iva = 1
        if (listadoClientes[i].iva === 'FACTURA A') id_Iva = 1
        if (listadoClientes[i].iva === 'Insc') id_Iva = 1
        if (listadoClientes[i].iva === 'FACT A') id_Iva = 1
        if (listadoClientes[i].iva === 'factura a ') id_Iva = 1
        if (listadoClientes[i].iva === 'factura a ') id_Iva = 1
        if (listadoClientes[i].iva === 'resp incrip') id_Iva = 1
        if (listadoClientes[i].iva === 'RESP INSC') id_Iva = 1
        if (listadoClientes[i].iva === 'SRL') id_Iva = 1
        if (listadoClientes[i].iva === 'factura A') id_Iva = 1
        if (listadoClientes[i].iva === '20-22373921-1') id_Iva = 1
        if (listadoClientes[i].iva === '20-') id_Iva = 1
        if (listadoClientes[i].iva === '20-24764951-5') id_Iva = 1
        if (listadoClientes[i].iva === 'RESPONSABKLE INSCRIPTO') id_Iva = 1
        if (listadoClientes[i].iva === '20-23245841-1') id_Iva = 1
        if (listadoClientes[i].iva === '30-2586325888-7') id_Iva = 1
        if (listadoClientes[i].iva === '27-14101621-6') id_Iva = 1
        if (listadoClientes[i].iva === 'RESSPONSABLE INSCRIPTO') id_Iva = 1
        if (listadoClientes[i].iva === 'Responsable Inscripto ') id_Iva = 1
        if (listadoClientes[i].iva === 'inc ') id_Iva = 1
        if (listadoClientes[i].iva === 'Insc') id_Iva = 1
        if (listadoClientes[i].iva === '9') id_Iva = 1
        if (listadoClientes[i].iva === '100') id_Iva = 1
        if (listadoClientes[i].iva === '1111') id_Iva = 1
        if (listadoClientes[i].iva === 'ZERO CON IVA') id_Iva = 1
        if (listadoClientes[i].iva === '0 con iva') id_Iva = 1
        if (listadoClientes[i].iva === 'en formacion') id_Iva = 1
        if (listadoClientes[i].iva === '09') id_Iva = 1
        if (listadoClientes[i].iva === 'sa') id_Iva = 1
        if (listadoClientes[i].iva === 'z') id_Iva = 1
        if (listadoClientes[i].iva === 'resp inscripta') id_Iva = 1
        if (listadoClientes[i].iva === 'responsable inscriptos \n\n') id_Iva = 1
        if (listadoClientes[i].iva === 'R I ') id_Iva = 1
        if (listadoClientes[i].iva === 'resp Insc') id_Iva = 1
        if (listadoClientes[i].iva === '_') id_Iva = 1
        if (listadoClientes[i].iva === 'z') id_Iva = 1
        if (listadoClientes[i].iva === '21') id_Iva = 1
        if (listadoClientes[i].iva === 'responsable inscriptos ') id_Iva = 1
        if (listadoClientes[i].iva === 'Resp.Inscripto') id_Iva = 1
        if (listadoClientes[i].iva === 'resp.inscripto') id_Iva = 1
        if (listadoClientes[i].iva === 'resp.inscripto') id_Iva = 1
        if (listadoClientes[i].iva === 'w') id_Iva = 1
        if (listadoClientes[i].iva === 'rinscripto') id_Iva = 1
        if (listadoClientes[i].iva === 'res p') id_Iva = 1
        if (listadoClientes[i].iva === 'xxxx') id_Iva = 1
        if (listadoClientes[i].iva === 'T') id_Iva = 1
        if (listadoClientes[i].iva === 't') id_Iva = 1
        if (listadoClientes[i].iva === 'vv') id_Iva = 1
        if (listadoClientes[i].iva === 'consultar') id_Iva = 1
        if (listadoClientes[i].iva === 'RESPONSABLE INSCRIPTO Factura ')
          id_Iva = 1
        if (listadoClientes[i].iva === 'RESPONSABLE INSCRIPTA') id_Iva = 1
        if (listadoClientes[i].iva === '111') id_Iva = 1
        if (listadoClientes[i].iva === 'responsable Inscripto ') id_Iva = 1
        if (listadoClientes[i].iva === '. ') id_Iva = 1
        if (listadoClientes[i].iva === 'rid.  retiran x deposit ') id_Iva = 1
        if (listadoClientes[i].iva === '309905') id_Iva = 1
        if (listadoClientes[i].iva === 'R.inscripto') id_Iva = 1
        if (listadoClientes[i].iva === 'R.I') id_Iva = 1
        if (listadoClientes[i].iva === '1188.81') id_Iva = 1
        if (listadoClientes[i].iva === '¿') id_Iva = 1
        if (listadoClientes[i].iva === '48124698') id_Iva = 1
        if (listadoClientes[i].iva === '0221155448080 cel') id_Iva = 1
        if (listadoClientes[i].iva === 'Nueva sucursal de Muebles Nata')
          id_Iva = 1
        if (listadoClientes[i].iva === '50') id_Iva = 1
        if (listadoClientes[i].iva === 'mitad y mitad') id_Iva = 1
        if (listadoClientes[i].iva === 'nn') id_Iva = 1
        if (listadoClientes[i].iva === 'AUTONOMO') id_Iva = 1
        if (listadoClientes[i].iva === 'Constanza Contacto') id_Iva = 1
        /* Monotributo */
        if (listadoClientes[i].iva === 'monotributista') id_Iva = 4
        if (listadoClientes[i].iva === 'MONOTRIBUTISTA') id_Iva = 4
        if (listadoClientes[i].iva === 'mtb') id_Iva = 4
        if (listadoClientes[i].iva === 'MTB ') id_Iva = 4
        if (listadoClientes[i].iva === 'MONOTRIBUTISTA FC B') id_Iva = 4
        if (listadoClientes[i].iva === 'monotributo ') id_Iva = 4
        if (listadoClientes[i].iva === 'MONOTRIBUTO ') id_Iva = 4
        if (listadoClientes[i].iva === 'monotrubuto') id_Iva = 4
        if (listadoClientes[i].iva === 'montributo') id_Iva = 4
        if (listadoClientes[i].iva === 'Monotributo') id_Iva = 4
        if (listadoClientes[i].iva === '020 MONOTRIBUTO') id_Iva = 4
        if (listadoClientes[i].iva === 'Monotributo') id_Iva = 4
        if (listadoClientes[i].iva === 'mm') id_Iva = 4
        if (listadoClientes[i].iva === 'monotribut') id_Iva = 4
        if (listadoClientes[i].iva === 'M') id_Iva = 4
        if (listadoClientes[i].iva === 'Mtb') id_Iva = 4
        if (listadoClientes[i].iva === 'M T') id_Iva = 4
        if (listadoClientes[i].iva === 'MT ') id_Iva = 4
        if (listadoClientes[i].iva === 'monot') id_Iva = 4
        if (listadoClientes[i].iva === 'monotributo c') id_Iva = 4
        if (listadoClientes[i].iva === 'monotriuto c ') id_Iva = 4
        if (listadoClientes[i].iva === 'MONOTRIBUTO') id_Iva = 4
        if (listadoClientes[i].iva === 'monotibuto') id_Iva = 4
        if (listadoClientes[i].iva === 'minotributusta') id_Iva = 4
        if (listadoClientes[i].iva === 'monotibutista') id_Iva = 4
        if (listadoClientes[i].iva === 'Monotributo ') id_Iva = 4
        if (listadoClientes[i].iva === 'monotibuto') id_Iva = 4
        if (listadoClientes[i].iva === 'monitributo') id_Iva = 4
        if (listadoClientes[i].iva === 'monotrib.') id_Iva = 4
        if (listadoClientes[i].iva === 'monotributo') id_Iva = 4
        if (listadoClientes[i].iva === 'Monotributista') id_Iva = 4
        if (listadoClientes[i].iva === 'MONOTRIBUSTISTA') id_Iva = 4
        if (listadoClientes[i].iva === 'Monitributista') id_Iva = 4
        if (listadoClientes[i].iva === 'monotributista ') id_Iva = 4
        if (listadoClientes[i].iva === 'responsable monotributo ') id_Iva = 4
        if (listadoClientes[i].iva === 'r. monotributo') id_Iva = 4
        if (listadoClientes[i].iva === 'MONOTRIBUTO///FACTURAS B') id_Iva = 4
        if (listadoClientes[i].iva === 'CONSUMIDOR FINAL  FACTURA B ')
          id_Iva = 4
        if (listadoClientes[i].iva === 'monotributo b') id_Iva = 4
        if (listadoClientes[i].iva === 'MONOTRIBUTO b') id_Iva = 4
        if (listadoClientes[i].iva === 'MONOTRIB') id_Iva = 4
        if (listadoClientes[i].iva === 'mono') id_Iva = 4
        if (listadoClientes[i].iva === 'consumidor final/monotributo')
          id_Iva = 4
        if (listadoClientes[i].iva === 'MONOTRIBUTOc d') id_Iva = 4
        if (listadoClientes[i].iva === 'MONOTRIBUTO///FACTURA A') id_Iva = 4
        if (listadoClientes[i].iva === 'MONOTRIBUTO FACT C ') id_Iva = 4
        if (listadoClientes[i].iva === 'Monotributista\n') id_Iva = 4
        if (listadoClientes[i].iva === 'Monotributista ') id_Iva = 4
        if (listadoClientes[i].iva === 'monotriuto ') id_Iva = 4
        if (listadoClientes[i].iva === 'MONOTROIBUTO') id_Iva = 4
        if (listadoClientes[i].iva === '27232364468 MONO') id_Iva = 4
        if (listadoClientes[i].iva === 'mt') id_Iva = 4
        if (listadoClientes[i].iva === 'MONOTRIBUTISTA B ') id_Iva = 4
        if (listadoClientes[i].iva === 'mmonto') id_Iva = 4
        if (listadoClientes[i].iva === 'MONOTRIBUTO  FACTURAR B') id_Iva = 4
        if (listadoClientes[i].iva === 'minotributo') id_Iva = 4
        if (listadoClientes[i].iva === 'monotributo\n') id_Iva = 4

        /* Excento */
        if (listadoClientes[i].iva === 'iva excento') id_Iva = 3
        if (listadoClientes[i].iva === 'EXENTO') id_Iva = 3
        if (listadoClientes[i].iva === 'excento') id_Iva = 3
        if (listadoClientes[i].iva === 'IVA EXCENTO') id_Iva = 3
        if (listadoClientes[i].iva === 'EXCENTO O EN FACTURA E ') id_Iva = 3
        if (listadoClientes[i].iva === 'EXENTO DE IVA    FACTURA  E') id_Iva = 3
        if (listadoClientes[i].iva === 'FACTURA E') id_Iva = 3
        if (listadoClientes[i].iva === 'IVA EXENTO') id_Iva = 3
        if (listadoClientes[i].iva === 'exento ') id_Iva = 3
        if (listadoClientes[i].iva === 'Exento') id_Iva = 3
        if (listadoClientes[i].iva === 'exento') id_Iva = 3
        if (listadoClientes[i].iva === 'EXCENTO') id_Iva = 3
        if (listadoClientes[i].iva === 'ex efectoef') id_Iva = 3
        if (listadoClientes[i].iva === 'e') id_Iva = 3

        /* Consumidor Final */
        if (listadoClientes[i].iva === 'S/IVA') id_Iva = 2
        if (listadoClientes[i].iva === '0') id_Iva = 2
        if (listadoClientes[i].iva === '0.00') id_Iva = 2
        if (listadoClientes[i].iva === '00') id_Iva = 2
        if (listadoClientes[i].iva === '000') id_Iva = 2
        if (listadoClientes[i].iva === 'no') id_Iva = 2
        if (listadoClientes[i].iva === 'consumidor final') id_Iva = 2
        if (listadoClientes[i].iva === 'consumidor final ') id_Iva = 2
        if (listadoClientes[i].iva === 'CONSUMIDOR FINAL ') id_Iva = 2
        if (listadoClientes[i].iva === 'Consumidor Final') id_Iva = 2
        if (listadoClientes[i].iva === 'CONSUMIDOR FINAL') id_Iva = 2
        if (listadoClientes[i].iva === 'Consumidor final') id_Iva = 2
        if (listadoClientes[i].iva === '.CONSUMIDOR FINAL') id_Iva = 2
        if (listadoClientes[i].iva === 'cons final  ') id_Iva = 2
        if (listadoClientes[i].iva === 'cons final ') id_Iva = 2
        if (listadoClientes[i].iva === 'cons final') id_Iva = 2
        if (listadoClientes[i].iva === 'Comsumidor final') id_Iva = 2
        if (listadoClientes[i].iva === ' c') id_Iva = 2
        if (listadoClientes[i].iva === 'Comsumidor final') id_Iva = 2
        if (listadoClientes[i].iva === 'CONSUMIDOR FINAL SIN DATOS') id_Iva = 2
        if (listadoClientes[i].iva === 'CONSUMIDOR') id_Iva = 2
        if (listadoClientes[i].iva === 'cons. final') id_Iva = 2
        if (listadoClientes[i].iva === 'Consumidor Final factura B') id_Iva = 2
        if (listadoClientes[i].iva === 'cons final o ') id_Iva = 2
        if (listadoClientes[i].iva === ' CONSUMIDOR FINAL') id_Iva = 2
        if (listadoClientes[i].iva === '1consumidor final') id_Iva = 2
        if (listadoClientes[i].iva === '1 CONSUMIDOR FINAL') id_Iva = 2
        if (listadoClientes[i].iva === 'CONS FINAL') id_Iva = 2
        if (listadoClientes[i].iva === 'cons final  18136157') id_Iva = 2
        if (listadoClientes[i].iva === 'FACTURA C') id_Iva = 2
        if (listadoClientes[i].iva === 'CF') id_Iva = 2
        if (listadoClientes[i].iva === 'CONSUMIDOR FINAL factura a') id_Iva = 2
        if (listadoClientes[i].iva === 'CONSUMIDOR FINAL IVA INCLUIDO')
          id_Iva = 2
        if (listadoClientes[i].iva === 'CONSUMIDOR FINAL FACT B') id_Iva = 2
        if (listadoClientes[i].iva === 'CONSUMIDOR FINAL CON IVA') id_Iva = 2
        if (listadoClientes[i].iva === 'CONSUMIDOR FINAL FACTURA B') id_Iva = 2
        if (listadoClientes[i].iva === 'MONOTRIBUTISTA / CAT B') id_Iva = 4
        if (listadoClientes[i].iva === 'B') id_Iva = 2
        if (listadoClientes[i].iva === 'b') id_Iva = 2
        if (listadoClientes[i].iva === 'FACT B') id_Iva = 2
        if (listadoClientes[i].iva === 'facturas  B') id_Iva = 2
        if (listadoClientes[i].iva === 'MONOTRIBUTO///FACTURA B') id_Iva = 2
        if (listadoClientes[i].iva === ' FACTURA B') id_Iva = 2
        if (listadoClientes[i].iva === 'FACTURA B') id_Iva = 2
        if (listadoClientes[i].iva === 'factura B') id_Iva = 2
        if (listadoClientes[i].iva === 'FACTURA B ') id_Iva = 2
        if (listadoClientes[i].iva === 'factura c ') id_Iva = 2

        if (listadoClientes[i].iva === null) id_Iva = 1
        if (id_Iva === 0) {
          arraySucio.push(listadoClientes[i].iva)
        }
        const newArray: any = [
          {
            idClient: Number(listadoClientes[i].id),
            userName: listadoClientes[i].name,
            nameStore: listadoClientes[i].commercial_name,
            idIva: id_Iva,
            cuit: listadoClientes[i].cuit,
            province: listadoClientes[i].province,
            city: listadoClientes[i].city,
            phone: listadoClientes[i].phone,
            adress: listadoClientes[i].address,
            email: listadoClientes[i].mail,
            expresso: listadoClientes[i].expresso,
            fechaIngreso: listadoClientes[i]?.fecha_cliente
              ? listadoClientes[i].fecha_cliente
              : new Date(),
            adressShipping: listadoClientes[i].address,
          },
        ]
        await db.insert(clients).values(newArray)
        //console.log(newArray)
      }
      console.log('Seed de clientes completado')
    } else {
      console.log('Seed de clientes no trajo datos')
    }
    // You can further process the result here, e.g., seeding a database
  } catch (error) {
    console.error('Error fetching data:', error)
  }
}

async function main() {
  try {
    //await seed_client_new()

    // tablas para metricas.
    // await seed_tablas_parametricas()
    console.log('Seeding completed')
  } catch (error) {
    console.error('Error during seeding:', error)
    process.exit(1)
  }
}
main()
