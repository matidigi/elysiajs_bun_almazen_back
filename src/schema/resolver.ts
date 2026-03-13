import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import {
  eq,
  sql,
  ne,
  or,
  like,
  and,
  desc,
  asc,
  count,
  gte,
  lte,
  inArray,
  ilike,
  sum,
  gt,
  not,
} from "drizzle-orm";
import fs from "fs";
import MD5 from "md5";
import bcrypt from "bcryptjs";
import * as jwt from "jsonwebtoken";
//import sgMail from '@sendgrid/mail'
const { exec } = require("child_process");

const DB_NAME = "almazen";
const DB_USER = "matidigi99";
const DB_PASSWORD = "ay0KvTbxRq8j";
const DB_HOST = "ep-rapid-flower-890414-pooler.us-east-2.aws.neon.tech";
const DB_PORT = "5432"; // Default PostgreSQL port

import path from "path";
const BACKUP_DIR = path.join(__dirname, "backups");
import dotenv from "dotenv";
import {
  clients,
  tipoIva,
  auditOrder,
  product,
  stateOrder,
  ordenArmado,
  order,
  stateProduct,
  eventOnOrder,
  tablaAccionesLog,
  typeCobro,
  UserUpdate,
  userWholeSaler,
  orderConcurrency,
  orderCodeBar,
  user,
  category,
  locationProduct,
  detaillOrderCodeBar,
  profile,
  stateOrderCodeBar,
  logItemsOrders,
  orderDetail,
  OrderSelect,
  stateRecibo,
  detaillRecibo,
  recibos,
  ClientSelect,
  logItemsOrderInsert,
  OrderDetailSelect,
  OrderDetailInsert,
  OrderInsert,
  RecibosInsert,
  ClientInsert,
  ProductInsert,
  ProductSelect,
  UserInsert,
  UserSelect,
  OrderConcurrencyInsert,
  OrderCodeBarInsert,
  logAumentos,
  LogAumentosInsert,
  OrderArmadoSelect,
  OrderArmadoInsert,
  EventOnOrderInsert,
  CategorySelect,
  CategoryInsert,
  categoryLocation,
  CategoryLocationSelect,
  CategoryLocationInsert,
  LocationProductSelect,
  LocationProductInsert,
  DetaillOrderCodeBarInsert,
  DetaillOrderCodeBarSelect,
  logChangeProducts,
  logAccesosOrders,
  LogChangeProductsInsert,
  clientUserLink,
  ClientUserLinkInsert,
  stateUsers,
  configuration,
  configurationUpdate,
  configurationSelect,
} from "../db/schema";
import * as schema from "../db/schema";

// Esquemas generadores de las tablas.
// https://github.com/samchon/prisma-markdown

//import midlewareLog from '../scripts/middlewareLog';
dotenv.config();
const db = drizzle(neon(process.env.DATABASE_URL!), { schema });

const MENSAJE_LOGGIN_SUCCESS = 1;
const MENSAJE_LOGIN_PASSWORD_ERROR = 2;
const MENSAJE_LOGIN_USER_ERROR = 3;

function addMinutes(date: any, minutes: any) {
  date.setMinutes(date.getMinutes() + minutes);

  return date;
}
const resolvers = {
  // Upload: GraphQLUpload,
  Query: {
    /* allUrlImagesCloudinary: async (_parent: any, args: any) => {
       let cloud = 'dz9tzkfsw'
      let apiSecret = 'fitZZJGorTTZruBxp_5hjPtDosg'
      let apiKey = '371667781961553'
      let folderName = 'decoraciones_images_cloudinary'

      
      let cloud = 'matiascloudinary'
      let apiSecret = 'KCZp7rb-mSDGLA4QfjhHeM2M_Gw'
      let apiKey = '572872512491235'
      let folderName = 'almazen_images_cloudinary'

     // const url=`https://${apiKey}:${apiSecret}@api.cloudinary.com/v1_1/${cloud}/resources/image/upload?prefix=${folderName}`;

      
      try {

        const response = await axios.get(
          url
        )
         response.data.resources.map((item: any) => respuesta.push(item.url))
         
         
        const response:any = []
       


        const resultadoEsperado =await  cloudinary.api.resources({
          type: 'upload',
          prefix: 'almazen_images_cloudinary/',
          version: Math.floor(Date.now() / 1000), // Unique version based on current timestamp
          invalidate: true
        })
        .then(result => {
          
          return result;
        })
        .catch(error => {
          console.error(error);
        });
        console.log(resultadoEsperado);
        
        return response
      } catch (e) {
        return e
      }
    },*/
    allClient: async (_parent: any, args: any) => {
      try {
        return await db
          .select({
            id_client: clients.idClient,
            userName: clients.userName,
            nameStore: clients.nameStore,
            id_iva: clients.idIva,
            cuit: clients.cuit,
            province: clients.province,
            city: clients.city,
            phone: clients.phone,
            adress: clients.adress,
            adress_shipping: clients.adressShipping,
            email: clients.email,
            expresso: clients.expresso,
            fechaIngreso: clients.fechaIngreso,
          })
          .from(clients);
      } catch (error) {
        throw error;
      }
    },

    getTipoIva: async (_parent: any, args: any) => {
      try {
        const iva = await db
          .select({
            id: tipoIva.id,
            iva: tipoIva.iva,
            multiplicador: tipoIva.multiplicador,
          })
          .from(tipoIva);
        return iva;
      } catch (error) {
        throw error;
      }
    },

    allParameters: async (_parent: any, args: any) => {
      try {
        const cantClients = await db.select({ value: count() }).from(clients);
        const cantOrders = await db.select({ value: count() }).from(order);
        const cantProducts = await db.select({ value: count() }).from(product);
        const cantUsers = await db.select({ value: count() }).from(user);

        const [productStock, productAgotado] = await Promise.all([
          db
            .select({ count: count().as("constock") })
            .from(product)
            .where(eq(product.idState, 1)),
          db
            .select({ count: count() })
            .from(product)
            .where(eq(product.idState, 5)),
        ]);

        const customproductAgotado = JSON.stringify(
          productAgotado,
          (key, value) => {
            return typeof value === "bigint" ? value.toString() : value; // <--- SOLUTION
          },
        );

        const outputObjectAgotado = JSON.parse(customproductAgotado);

        const customproductStock = JSON.stringify(
          productStock,
          (key, value) => {
            return typeof value === "bigint" ? value.toString() : value; // <--- SOLUTION
          },
        );

        const outputproductStock = JSON.parse(customproductStock);

        return {
          cantOrders: cantProducts,
          cantProducts: cantOrders,
          cantClients: cantClients,
          cantUsers: cantUsers,
          productosAgotados: Number(outputObjectAgotado[0].agotados),
          productosconStock: Number(outputproductStock[0].constock),
        };
      } catch (error) {
        throw error;
      }
    },

    allUsers: async (_parent: any, args: any) => {
      try {
        return await db
          .select({
            id_user: user.idUser,
            userName: user.userName,
            salerName: user.salerName,
            password: user.password,
            id_profile: user.idProfile,
            id_state_user: user.idStateUser,
            profile: {
              id_profile: profile.idProfile,
              profileType: profile.profileType,
            },
            state_user: stateUsers,
          })
          .from(user)
          .leftJoin(profile, eq(user.idProfile, profile.idProfile))
          .leftJoin(
            stateUsers,
            eq(user.idStateUser, stateUsers.id_state_users),
          );
      } catch (error) {
        throw error;
      }
    },
    // me traigo todos los productos
    allProducts: async (_parent: any, args: any) => {
      try {
        const productos = await db
          .select({
            id: product.id,
            name: product.name,
            id_state: product.idState,
            id_category: product.idCategory,
            description: product.description,
            state: stateProduct,
            category: category,
            code_bar: product.codeBar,
            avaiable: product.avaiable,
            price: product.price,
            stock: product.stock,
          })
          .from(product)
          .orderBy(asc(product.idState))
          .leftJoin(stateProduct, eq(product.idState, stateProduct.id))
          .leftJoin(category, eq(product.idCategory, category.id));
        const resultado = JSON.stringify(productos, (key, value) => {
          if (typeof value === "bigint") return value.toString();
          else return value;
        });
        return JSON.parse(resultado);
      } catch (error) {
        console.log(error);
        throw error;
      }
    },
    allLastProducts: async (_parent: any, args: any) => {
      try {
        const whereParams = [];

        whereParams.push(gte(product.stock, 0));
        whereParams.push(lte(product.stock, 4));

        const productos = await db
          .select({
            id: product.id,
            name: product.name,
            id_state: product.idState,
            id_category: product.idCategory,
            description: product.description,
            state: stateProduct,
            category: category,
            code_bar: product.codeBar,
            avaiable: product.avaiable,
            price: product.price,
          })
          .from(product)
          .leftJoin(stateProduct, eq(product.idState, stateProduct.id))
          .leftJoin(category, eq(product.idCategory, category.id))
          .where(and(...whereParams));
        const resultado = JSON.stringify(productos, (key, value) => {
          if (typeof value === "bigint") return value.toString();
          else return value;
        });
        return JSON.parse(resultado);
      } catch (error) {
        console.log(error);
        throw error;
      }
    },
    // me traigo todos los productos para android sin incluir a los agotados
    allProductsAndroid: async (_parent: any, args: any) => {
      try {
        /*
            Estados Productos
              1	AGOTADO
              2	SIN STOCK
              3	NUEVO
              5	CON STOCK
              6	PEND INGRESO
            */

        const productos = await db
          .select({
            id: product.id,
            name: product.name,
            id_state: product.idState,
            id_category: product.idCategory,
            description: product.description,
            state: stateProduct,
            category: category,
            code_bar: product.codeBar,
            avaiable: product.avaiable,
            price: product.price,
            stock: product.stock,
          })
          .from(product)
          .leftJoin(stateProduct, eq(product.idState, stateProduct.id))
          .leftJoin(category, eq(product.idCategory, category.id))
          .where(ne(product.idState, 1));

        const resultado = JSON.stringify(productos, (key, value) => {
          if (typeof value === "bigint") return value.toString();
          else return value;
        });
        return JSON.parse(resultado);
      } catch (error) {
        throw error;
      }
    },
    getStateProducts: async (_parent: any, args: any) => {
      try {
        const estados = await db
          .select({
            id: stateProduct.id,
            state: stateProduct.state,
          })
          .from(stateProduct);

        return estados;
      } catch (error) {
        throw error;
      }
    },

    getUbicationIdLocation: async (_parent: any, args: any) => {
      try {
        return await db
          .select({
            id_location: locationProduct.idLocation,
            nombre: locationProduct.nombre,
            id: locationProduct.id,
          })
          .from(locationProduct);
      } catch (error) {
        throw error;
      }
    },

    getCategorys: async (_parent: any, args: any) => {
      try {
        return await db
          .select({
            id: category.id,
            category: category.category,
            order_location: category.orderLocation,
          })
          .from(category);
      } catch (error) {
        throw error;
      }
    },

    getStateOrders: async (_parent: any, args: any) => {
      try {
        return await db
          .select({
            id: stateOrder.id,
            state: stateOrder.state,
          })
          .from(stateOrder);
      } catch (error) {
        throw error;
      }
    },

    getDetaillOrderBarCodeById: async (_parent: any, args: any) => {
      try {
        if (args.id !== "") {
          // consulta q uso un array por separado del join
          const orderBarCode: any = await db
            .select({
              id_order_codeBar: orderCodeBar.idOrderCodeBar,
              userName: orderCodeBar.userName,
              id_state: orderCodeBar.idState,
              fecha: orderCodeBar.fecha,
            })
            .from(orderCodeBar)
            .where(eq(orderCodeBar.idOrderCodeBar, Number(args.id)));

          // Step 2: Get the associated items_detaill
          const itemsDetaill = await db
            .select({
              id_detaill_OrderCodeBar:
                detaillOrderCodeBar.idDetaillOrderCodeBar,
              id_product: detaillOrderCodeBar.idProduct,
              nameProduct: detaillOrderCodeBar.nameProduct,
              price: detaillOrderCodeBar.price,
              code_bar: detaillOrderCodeBar.codeBar,
            })
            .from(detaillOrderCodeBar)
            .where(eq(detaillOrderCodeBar.idOrderCodeBar, Number(args.id)));

          // Step 3: Combine the results
          orderBarCode[0].items_detaill = itemsDetaill;

          return orderBarCode[0];
        }
      } catch (error) {
        throw error;
      }
    },
    getProfiles: async (_parent: any, args: any) => {
      try {
        return await db
          .select({
            id_profile: profile.idProfile,
            profileType: profile.profileType,
          })
          .from(profile);
      } catch (error) {
        throw error;
      }
    },
    getStateUsers: async (_parent: any, args: any) => {
      try {
        return await db
          .select({
            id_state_users: stateUsers.id_state_users,
            state: stateUsers.state,
          })
          .from(stateUsers);
      } catch (error) {
        throw error;
      }
    },

    getLogsByOrder: async (_parent: any, args: any) => {
      try {
        return await db
          .select({
            id_log_items_orders: logItemsOrders.idLogItemsOrders,
            userName: logItemsOrders.userName,
            id_order: logItemsOrders.idOrder,
            product_id: logItemsOrders.productId,
            name: logItemsOrders.name,
            price: logItemsOrders.price,
            quantity: logItemsOrders.quantity,
            fecha_cambio: logItemsOrders.fechaCambio,
            tipoAcciones: tablaAccionesLog,
            estadoActual: stateOrder.state,
          })
          .from(logItemsOrders)
          .leftJoin(
            tablaAccionesLog,
            eq(logItemsOrders.typeAction, tablaAccionesLog.id),
          )
          .leftJoin(stateOrder, eq(logItemsOrders.actualState, stateOrder.id))
          .where(eq(logItemsOrders.idOrder, Number(args.id_order)))
          .orderBy(desc(logItemsOrders.fechaCambio));
      } catch (error) {
        console.log("falla esto ", error);
        throw error;
      }
    },
    getQuerysHome: async (_parent: any, args: any) => {
      // este reporte se encarga de traer la info para el inicio
      const currentDate = new Date();
      const startOfMonth = new Date(
        currentDate.getFullYear(),
        currentDate.getMonth(),
        1,
      );
      const endOfMonth = new Date(
        currentDate.getFullYear(),
        currentDate.getMonth() + 1,
        0,
      );
      try {
        const [
          cantidadBandejaEntrada,
          cantidadBandejaEntradaMesActual,
          cantidadVentasMesActual,
          cantidadClientesNuevosMesActual,
          cantidadEnPreparacion,
          cantidadenFacturacion,
          cantidadFinalizadosMesActual,
          cantidadPreparacionActiva,
          cantidadPendienteEnvio,
        ] = await Promise.all([
          db
            .select({ count: count().as("bandejaEntrada") })
            .from(order)
            .where(eq(order.idStateOrder, 1)),
          db
            .select({ count: count().as("bandejaEntrada") })
            .from(order)
            .where(
              and(
                gte(order.fechaCreacion, startOfMonth),
                lte(order.fechaCreacion, endOfMonth),
                eq(order.idStateOrder, 1),
              ),
            ),
          db
            .select({ count: count().as("vendidos") })
            .from(order)
            .where(inArray(order.idStateOrder, [9, 10, 13, 14])),
          db
            .select({ count: count().as("clientesNuevos") })
            .from(clients)
            .where(
              and(
                gte(clients.fechaIngreso, startOfMonth),
                lte(clients.fechaIngreso, endOfMonth),
              ),
            ),
          db
            .select({ count: count().as("preaparacion") })
            .from(order)
            .where(inArray(order.idStateOrder, [7, 15, 20, 22])),
          db
            .select({ count: count().as("facturacion") })
            .from(order)
            .where(eq(order.idStateOrder, 9)),
          db
            .select({ count: count().as("finalizados") })
            .from(order)
            .where(
              and(
                gte(order.fechaCreacion, startOfMonth),
                lte(order.fechaCreacion, endOfMonth),
                eq(order.idStateOrder, 10),
              ),
            ),
          db
            .select({ count: count().as("preparacionActiva") })
            .from(order)
            .where(eq(order.idStateOrder, 20)),
          db
            .select({ count: count().as("pendienteEnvio") })
            .from(order)
            .where(eq(order.idStateOrder, 13)),
        ]);

        return {
          cantidadBandejaEntrada: cantidadBandejaEntrada[0].count,
          cantidadBandejaEntradaMesActual:
            cantidadBandejaEntradaMesActual[0].count,
          cantidadVentasMesActual: cantidadVentasMesActual[0].count,
          cantidadClientesNuevosMesActual:
            cantidadClientesNuevosMesActual[0].count,
          cantidadEnPreparacion: cantidadEnPreparacion[0].count,
          cantidadenFacturacion: cantidadenFacturacion[0].count,
          cantidadFinalizadosMesActual: cantidadFinalizadosMesActual[0].count,
          cantidadPreparacionActiva: cantidadPreparacionActiva[0].count,
          cantidadPendienteEnvio: cantidadPendienteEnvio[0].count,
        };
      } catch (error) {
        console.log("que error es", error);
        throw error;
      }
    },
    // repasar audi
    getAuditoriaByProduct: async (_parent: any, args: any) => {
      const take = args.InputFilterAuditoria.take;
      const skip = args.InputFilterAuditoria.skip;
      try {
        // cambiar
        const [consulta, cantidad] = await Promise.all([
          await db
            .select({
              order_id: orderDetail.orderId,
              cliente: clients.userName,
              fecha: order.fechaCreacion,
              cantidades: orderDetail.quantity,
            })
            .from(orderDetail)
            .leftJoin(order, eq(orderDetail.orderId, order.idOrder))
            .leftJoin(clients, eq(order.idClient, clients.idClient))
            .where(
              eq(orderDetail.productId, args.InputFilterAuditoria.product_id),
            )
            .orderBy(desc(order.fechaCreacion))
            .limit(Number(take))
            .offset(Number(skip)),
          // matito
          db
            .select({ count: count().as("cantidad") })
            .from(orderDetail)
            .leftJoin(order, eq(orderDetail.orderId, order.idOrder))
            .leftJoin(clients, eq(order.idClient, clients.idClient))
            .where(
              eq(orderDetail.productId, args.InputFilterAuditoria.product_id),
            ),
        ]);
        return {
          respuesta: consulta,
          cantidad: cantidad[0].count,
        };
      } catch (error) {
        console.log(error);
        throw error;
      }
    },

    getAuditoriaLog: async (_parent: any, args: any) => {
      try {
        //cambiar sql
        const logs = await db
          .select({
            id_auditOrder: auditOrder.idAuditOrder,
            userName: auditOrder.userName,
            id_order: auditOrder.idOrder,
            typeAction: auditOrder.typeAction,
            id_state: auditOrder.idState,
            fecha: auditOrder.fecha,
            tipoAcciones: tablaAccionesLog,
          })
          .from(auditOrder)
          .leftJoin(
            tablaAccionesLog,
            eq(auditOrder.typeAction, tablaAccionesLog.id),
          )
          .where(eq(auditOrder.idOrder, parseInt(args.id_order)))
          .orderBy(desc(auditOrder.fecha));

        return logs;
      } catch (error) {
        throw error;
      }
    },
    getOrderById: async (_parent: any, args: any, context: any) => {
      try {
        const orderId = parseInt(args.id);

        // Si no se pasa un ID válido, retornamos 'orden vacia'
        if (!orderId) {
          return "orden vacia";
        }

        // Ejecutar las dos consultas en paralelo
        const [detalle, orden] = await Promise.all([
          db
            .select({
              id_detaill_order: orderDetail.idDetaillOrder,
              product_id: product.id,
              quantity: orderDetail.quantity,
              product: {
                id: product.id,
                name: product.name,
                description: product.description,
                price: product.price,
                id_state: product.idState,
                id_category: product.idCategory,
                stock: product.stock,
                code_bar: product.codeBar,
                avaiable: product.avaiable,
              },
              state: {
                id: stateProduct.id,
                state: stateProduct.state,
              },
              category: {
                id: category.id,
                category: category.category,
                order_location: category.orderLocation,
              },
              name: product.name,
              price_detail: orderDetail.priceDetail,
            })
            .from(orderDetail)
            .where(eq(orderDetail.orderId, orderId))
            .leftJoin(product, eq(product.id, orderDetail.productId))
            .leftJoin(category, eq(product.idCategory, category.id))
            .leftJoin(stateProduct, eq(product.idState, stateProduct.id))
            .orderBy(asc(category)),

          db.query.order.findMany({
            where: eq(order.idOrder, orderId),
            extras: {
              id_order: sql`(${order.idOrder})`.as("id_order"),
              id_client: sql`(${order.idClient})`.as("id_client"),
              vendedor: sql`(${order.vendedor})`.as("vendedor"),
              cotizador: sql`(${order.cotizador})`.as("cotizador"),
              id_state_order: sql`(${order.idStateOrder})`.as("id_state_order"),
              id_origen_order: sql`(${order.idOrigenOrder})`.as(
                "id_origen_order",
              ),
              iva: sql`(${order.iva})`.as("iva"),
              subtotal: sql`(${order.subtotal})`.as("subtotal"),
              total: sql`(${order.total})`.as("total"),
              discount: sql`(${order.discount})`.as("discount"),
              discountCode: sql`(${order.discountCode})`.as("discountCode"),
              fechaCreacion: sql`(${order.fechaCreacion})`.as("fechaCreacion"),
              fechaEnvio: sql`(${order.fechaEnvio})`.as("fechaEnvio"),
              date_last_modif: sql`(${order.dateLastModif})`.as(
                "date_last_modif",
              ),
              notes_observations: sql`(${order.notesObservations})`.as(
                "notes_observations",
              ),
            },
          }),
        ]);

        // Si no hay datos de orden, retornar 'orden vacia'
        if (!orden || orden.length === 0) {
          return "orden vacia";
        }

        // Consolidamos los datos
        const salida = {
          id_order: orden[0].idOrder,
          id_client: orden[0].idClient,
          vendedor: orden[0].vendedor,
          cotizador: orden[0].cotizador,
          id_state_order: orden[0].idStateOrder,
          id_origen_order: orden[0].idOrigenOrder,
          iva: orden[0].iva,
          subtotal: orden[0].subtotal,
          total: orden[0].total,
          discount: orden[0].discount,
          discountCode: orden[0].discountCode,
          fechaCreacion: orden[0].fechaCreacion,
          fechaEnvio: orden[0].fechaEnvio,
          date_last_modif: orden[0].dateLastModif,
          notes_observations: orden[0].notesObservations,
          items_detaill: detalle,
        };

        return salida;
      } catch (error) {
        throw error;
      }
    },

    getOrderByIdLocation: async (_parent: any, args: any, context: any) => {
      try {
        const orderId = parseInt(args.id);

        // Si no se pasa un ID válido, retornamos 'orden vacia'
        if (!orderId) {
          return "orden vacia";
        }

        // Ejecutar las dos consultas en paralelo
        const [detalle, orden] = await Promise.all([
          db
            .select({
              id_detaill_order: orderDetail.idDetaillOrder,
              product_id: product.id,
              quantity: orderDetail.quantity,
              product: {
                id: product.id,
                name: product.name,
                description: product.description,
                price: product.price,
                id_state: product.idState,
                id_category: product.idCategory,
                stock: product.stock,
                code_bar: product.codeBar,
                avaiable: product.avaiable,
              },
              state: {
                id: stateProduct.id,
                state: stateProduct.state,
              },
              category: {
                id: category.id,
                category: category.category,
                order_location: category.orderLocation,
              },
              name: product.name,
              price_detail: product.price,
              location: categoryLocation.ubicacion,
            })
            .from(orderDetail)
            .where(eq(orderDetail.orderId, orderId))
            .leftJoin(product, eq(product.id, orderDetail.productId))
            .leftJoin(category, eq(product.idCategory, category.id))
            .leftJoin(stateProduct, eq(product.idState, stateProduct.id))
            .leftJoin(locationProduct, eq(product.name, locationProduct.nombre))
            .leftJoin(
              categoryLocation,
              eq(locationProduct.idLocation, categoryLocation.idUbication),
            )
            .orderBy(asc(category)),

          db.query.order.findMany({
            where: eq(order.idOrder, orderId),
            extras: {
              id_order: sql`(${order.idOrder})`.as("id_order"),
              id_client: sql`(${order.idClient})`.as("id_client"),
              vendedor: sql`(${order.vendedor})`.as("vendedor"),
              cotizador: sql`(${order.cotizador})`.as("cotizador"),
              id_state_order: sql`(${order.idStateOrder})`.as("id_state_order"),
              id_origen_order: sql`(${order.idOrigenOrder})`.as(
                "id_origen_order",
              ),
              iva: sql`(${order.iva})`.as("iva"),
              subtotal: sql`(${order.subtotal})`.as("subtotal"),
              total: sql`(${order.total})`.as("total"),
              discount: sql`(${order.discount})`.as("discount"),
              discountCode: sql`(${order.discountCode})`.as("discountCode"),
              fechaCreacion: sql`(${order.fechaCreacion})`.as("fechaCreacion"),
              fechaEnvio: sql`(${order.fechaEnvio})`.as("fechaEnvio"),
              date_last_modif: sql`(${order.dateLastModif})`.as(
                "date_last_modif",
              ),
              notes_observations: sql`(${order.notesObservations})`.as(
                "notes_observations",
              ),
            },
          }),
        ]);

        // Si no hay datos de orden, retornar 'orden vacia'
        if (!orden || orden.length === 0) {
          return "orden vacia";
        }

        // Consolidamos los datos
        const salida = {
          id_order: orden[0].idOrder,
          id_client: orden[0].idClient,
          vendedor: orden[0].vendedor,
          cotizador: orden[0].cotizador,
          id_state_order: orden[0].idStateOrder,
          id_origen_order: orden[0].idOrigenOrder,
          iva: orden[0].iva,
          subtotal: orden[0].subtotal,
          total: orden[0].total,
          discount: orden[0].discount,
          discountCode: orden[0].discountCode,
          fechaCreacion: orden[0].fechaCreacion,
          fechaEnvio: orden[0].fechaEnvio,
          date_last_modif: orden[0].dateLastModif,
          notes_observations: orden[0].notesObservations,
          items_detaill: detalle,
        };

        return salida;
      } catch (error) {
        throw error;
      }
    },
    getOrderBardCodeList: async (_parent: any, args: any) => {
      try {
        const query = args.InputFilterBarCodeOrder.queryString;
        const page = args.InputFilterBarCodeOrder.skip;
        const pageSize = args.InputFilterBarCodeOrder.take;
        const id_state = args.id_state;
        const whereParams = [];

        if (query) {
          whereParams.push(
            or(
              ilike(orderCodeBar.userName, `%${query}%`),
              ilike(orderCodeBar.idState, `%${query}%`),
            ),
          );
        }
        if (id_state) {
          whereParams.push(eq(orderCodeBar.idState, id_state));
        }
        // cambiar sql
        const [codeBarOrders, cantidadCodeBarOrders] = await Promise.all([
          db
            .select({
              id_order_codeBar: orderCodeBar.idOrderCodeBar,
              userName: orderCodeBar.userName,
              id_state: orderCodeBar.idState,
              fecha: orderCodeBar.fecha,
              state: stateOrderCodeBar,
            })

            .from(orderCodeBar)
            .leftJoin(
              stateOrderCodeBar,
              eq(orderCodeBar.idState, stateOrderCodeBar.idStateOrderCodeBar),
            )
            .where(and(...whereParams))
            .orderBy(desc(orderCodeBar.fecha))
            .limit(pageSize)
            .offset((page - 1) * pageSize),
          db
            .select({
              count: count(),
            })
            .from(orderCodeBar)
            .leftJoin(
              stateOrderCodeBar,
              eq(orderCodeBar.idState, stateOrderCodeBar.idStateOrderCodeBar),
            )
            .where(and(...whereParams))
            .limit(1),
        ]);

        return {
          codeBarOrders: codeBarOrders,
          cantidad: cantidadCodeBarOrders[0].count,
        };
      } catch (error) {
        console.log("error encontrado matias ", error);
        throw error;
      }
    },

    getUsersByFilters: async (_parent: any, args: any) => {
      try {
        const query = args.InputFiltersUser.query;
        const page = args.InputFiltersUser.skip;
        const pageSize = args.InputFiltersUser.take;
        const whereParams = [];
        const respuesta: any = [];
        if (query) {
          whereParams.push(
            or(
              ilike(user.userName, `%${query}%`),
              ilike(user.salerName, `%${query}%`),
            ),
          );
        }
        if (args.InputFiltersUser.id_state !== 0) {
          whereParams.push(
            eq(user.idStateUser, args.InputFiltersUser.id_state),
          );
        }
        // revisar falla el tema del profile en el select
        const [users, cantidadUsers] = await Promise.all([
          db.query.user.findMany({
            where: and(...whereParams),
            with: {
              profile: {
                extras: {
                  id_profile: sql`(${profile.idProfile})`.as("id_profile"),
                },
              },
              stateUsers: {
                extras: {
                  id_state_user: sql`(${stateUsers.id_state_users})`.as(
                    "id_state_users",
                  ),
                },
              },
            },
            limit: pageSize,
            offset: (page - 1) * pageSize,
            orderBy: (user, { asc }) => [asc(user.userName)],
            extras: {
              id_user: sql`(${user.idUser})`.as("id_user"),
              userName: sql`(${user.userName})`.as("userName"),
              password: sql`(${user.password})`.as("password"),
              id_profile: sql`(${user.idProfile})`.as("id_profile"),
              id_state_user: sql`(${user.idStateUser})`.as("id_state_user"),
              fecha_creacion: sql`(${user.idUser})`.as("fecha_creacion"),
              salerName: sql`(${user.salerName})`.as("salerName"),
            },
          }),

          db
            .select({
              count: count(),
            })
            .from(user)
            .leftJoin(profile, eq(user.idProfile, profile.idProfile))
            .where(and(...whereParams))

            .limit(1),
        ]);

        // pija que anda
        users.map((user) => {
          const userReal = {
            id_user: user.idUser,
            userName: user.userName,
            password: user.password,
            id_profile: user.idProfile,
            state_user: user.stateUsers,
            fecha_creacion: user.fechaCreacion,
            salerName: user.salerName,
            profile: user.profile,
          };
          respuesta.push(userReal);
        });

        return { user: respuesta, cantidad: cantidadUsers[0].count };
      } catch (error) {
        console.log("error encontrado matias ", error);
        throw error;
      }
    },
    getUsersExternalsByFilters: async (_parent: any, args: any) => {
      try {
        const query = args.InputFiltersUser.query;
        const page = args.InputFiltersUser.skip;
        const pageSize = args.InputFiltersUser.take;
        const whereParams = [];
        const respuesta: any = [];
        if (query) {
          whereParams.push(
            or(
              ilike(userWholeSaler.userName, `%${query}%`),
              ilike(userWholeSaler.salerName, `%${query}%`),
            ),
          );
        }
        if (args.InputFiltersUser.id_state !== 0) {
          whereParams.push(
            eq(userWholeSaler.idStateUser, args.InputFiltersUser.id_state),
          );
        }
        // revisar falla el tema del profile en el select
        const [users, cantidadUsers] = await Promise.all([
          db.query.userWholeSaler.findMany({
            where: and(...whereParams),
            with: {
              profile: {
                extras: {
                  id_profile: sql`(${profile.idProfile})`.as("id_profile"),
                },
              },
              stateUsers: {
                extras: {
                  id_state_user: sql`(${stateUsers.id_state_users})`.as(
                    "id_state_users",
                  ),
                },
              },
            },
            limit: pageSize,
            offset: (page - 1) * pageSize,
            orderBy: (user, { asc }) => [asc(user.userName)],
            extras: {
              id_user: sql`(${userWholeSaler.idWholerSaler})`.as("id_user"),
              userName: sql`(${userWholeSaler.userName})`.as("userName"),
              password: sql`(${userWholeSaler.password})`.as("password"),
              id_profile: sql`(${userWholeSaler.idProfile})`.as("id_profile"),
              id_state_user: sql`(${userWholeSaler.idStateUser})`.as(
                "id_state_user",
              ),
              fecha_creacion: sql`(${userWholeSaler.idWholerSaler})`.as(
                "fecha_creacion",
              ),
              salerName: sql`(${userWholeSaler.salerName})`.as("salerName"),
            },
          }),

          db
            .select({
              count: count(),
            })
            .from(userWholeSaler)
            .leftJoin(profile, eq(userWholeSaler.idProfile, profile.idProfile))
            .where(and(...whereParams))

            .limit(1),
        ]);

        // pija que anda
        users.map((user) => {
          const userReal = {
            id_user: user.idWholerSaler,
            userName: user.userName,
            password: user.password,
            id_profile: user.idProfile,
            state_user: user.stateUsers,
            fecha_creacion: user.fechaCreacion,
            salerName: user.salerName,
            profile: user.profile,
          };
          respuesta.push(userReal);
        });

        return { user: respuesta, cantidad: cantidadUsers[0].count };
      } catch (error) {
        console.log("error encontrado matias ", error);
        throw error;
      }
    },

    getProductByFilters: async (_parent: any, args: any) => {
      try {
        const query = args.InputFiltersProduct.query;
        const categoriaBuscada = args.InputFiltersProduct.category;
        const page = args.InputFiltersProduct.skip;
        const pageSize = args.InputFiltersProduct.take;
        const whereParams = [];

        if (query) {
          whereParams.push(
            or(
              ilike(product.name, `%${query}%`),
              ilike(product.description, `%${query}%`),
            ),
          );
        }

        if (categoriaBuscada !== 0) {
          whereParams.push(eq(product.idCategory, Number(categoriaBuscada)));
        }

        const [productos, cantidadProductos] = await Promise.all([
          db
            .select({
              id: product.id,
              name: product.name,
              price: product.price,
              id_state: product.idState,
              id_category: product.idCategory,
              description: product.description,
              code_bar: product.codeBar,
              avaiable: product.avaiable,
              stock: product.stock,
              category: category,
              state: stateProduct,
            })

            .from(product)
            .leftJoin(category, eq(product.idCategory, category.id))
            .leftJoin(stateProduct, eq(product.idState, stateProduct.id))
            .where(and(...whereParams))
            .groupBy(product.id, category.id, stateProduct.id)
            .orderBy(asc(product.idState))
            .limit(pageSize)
            .offset((page - 1) * pageSize),
          db
            .select({
              count: count(),
            })
            .from(product)
            .leftJoin(category, eq(product.idCategory, category.id))
            .leftJoin(stateProduct, eq(product.idState, stateProduct.id))
            .where(and(...whereParams))
            .limit(1),
        ]);
        return { product: productos, cantidad: cantidadProductos[0].count };
      } catch (error) {
        console.log("error encontrado matias ", error);
        throw error;
      }
    },

    getLogCambiosProductos: async (_parent: any, args: any) => {
      try {
        const query = args.InputFiltersLogProduct.query;
        const page = args.InputFiltersLogProduct.skip;
        const pageSize = args.InputFiltersLogProduct.take;
        const whereParams = [];

        if (query) {
          whereParams.push(
            or(
              ilike(logChangeProducts.name, `%${query}%`),
              ilike(logChangeProducts.description, `%${query}%`),
            ),
          );
        }

        const [logCambios, cantidadProductos] = await Promise.all([
          db
            .select({
              id: logChangeProducts.id,
              id_product: logChangeProducts.idProduct,
              name: logChangeProducts.name,
              description: logChangeProducts.description,
              price: logChangeProducts.price,
              id_state: logChangeProducts.idState,
              id_category: logChangeProducts.idCategory,
              stock: logChangeProducts.stock,
              code_bar: logChangeProducts.codeBar,
              avaiable: logChangeProducts.avaiable,
              userName: logChangeProducts.userName,
              typoAccion: logChangeProducts.typoAccion,
              fechaAccion: logChangeProducts.fechaAccion,
            })

            .from(logChangeProducts)

            .where(and(...whereParams))
            .groupBy(logChangeProducts.id, logChangeProducts.idProduct)
            .orderBy(asc(logChangeProducts.idState))
            .limit(pageSize)
            .offset((page - 1) * pageSize),
          db
            .select({
              count: count(),
            })
            .from(logChangeProducts)
            .where(and(...whereParams))
            .limit(1),
        ]);
        return { logCambios: logCambios, cantidad: cantidadProductos[0].count };
      } catch (error) {
        console.log("error encontrado matias ", error);
        throw error;
      }
    },
    getCategorysByFilters: async (_parent: any, args: any) => {
      try {
        const query = args.InputFiltersCategory.query;
        const page = args.InputFiltersCategory.skip;
        const pageSize = args.InputFiltersCategory.take;
        const whereParams = [];

        if (query) {
          whereParams.push(
            or(
              ilike(category.category, `%${query}%`),
              like(category.orderLocation, `%${query}%`),
            ),
          );
        }

        const [categorias, cantidadCategorias] = await Promise.all([
          db
            .select({
              id: category.id,
              category: category.category,
              order_location: category.orderLocation,
            })
            .from(category)
            .where(and(...whereParams))
            .groupBy(category.id)
            .orderBy(asc(category.id))
            .limit(pageSize)
            .offset((page - 1) * pageSize),
          db
            .select({
              // count: sql<number>`cast(count(${category.id}) as int)`,
              count: count(),
            })
            .from(category)
            .where(and(...whereParams))
            .limit(1),
        ]);
        return { category: categorias, cantidad: cantidadCategorias[0].count };
      } catch (error) {
        console.log("error encontrado matias ", error);
        throw error;
      }
    },

    getCategoryLocationByFilters: async (_parent: any, args: any) => {
      try {
        const query = args.InputFiltersCategoryLocation.queryString;
        const page = args.InputFiltersCategoryLocation.skip;
        const pageSize = args.InputFiltersCategoryLocation.take;
        const whereParams = [];

        if (query) {
          whereParams.push(
            or(
              ilike(categoryLocation.ubicacion, `%${query}%`),
              ilike(categoryLocation.descripcion, `%${query}%`),
            ),
          );
        }
        // thiago
        const [categoryLoc, cantidadCategoryLoc] = await Promise.all([
          db
            .select({
              id_category_location: categoryLocation.idCategoryLocation,
              id_ubication: categoryLocation.idUbication,
              ubicacion: categoryLocation.ubicacion,
              descripcion: categoryLocation.descripcion,
            })
            .from(categoryLocation)
            .where(and(...whereParams))
            .orderBy(asc(categoryLocation.ubicacion))
            .limit(pageSize)
            .offset((page - 1) * pageSize),
          db
            .select({
              count: count(),
            })
            .from(categoryLocation)
            .where(and(...whereParams))
            .limit(1),
        ]);

        return {
          categoryLocation: categoryLoc,
          cantidad: cantidadCategoryLoc[0].count,
        };
      } catch (error) {
        throw error;
      }
    },

    getUbicationByFilters: async (_parent: any, args: any) => {
      try {
        const query = args.InputFiltersUbication.queryString;
        const page = args.InputFiltersUbication.skip;
        const pageSize = args.InputFiltersUbication.take;
        const whereParams = [];

        if (query) {
          whereParams.push(or(ilike(locationProduct.nombre, `%${query}%`)));
        }

        const [locationProd, cantidadLocationProd] = await Promise.all([
          db.query.locationProduct.findMany({
            where: and(...whereParams),
            limit: pageSize,
            offset: (page - 1) * pageSize,
            orderBy: (locationProduct, { asc }) => [
              asc(locationProduct.nombre),
            ],
          }),
          db
            .select({
              count: count(),
            })
            .from(locationProduct)
            .where(and(...whereParams))
            .limit(1),
        ]);

        return {
          locationProduct: locationProd,
          cantidad: cantidadLocationProd[0].count,
        };
      } catch (error) {
        throw error;
      }
    },

    getIngresosOrders: async (_parent: any, args: any) => {
      try {
        const query = args.InputFiltersIngresosOrder.queryString;
        const queryInt = args.InputFiltersIngresosOrder.queryInt;
        const page = args.InputFiltersIngresosOrder.skip;
        const pageSize = args.InputFiltersIngresosOrder.take;
        const orderID = args.InputFiltersIngresosOrder.order_id;
        const whereParams = [];

        if (query) {
          whereParams.push(or(ilike(logAccesosOrders.userName, `%${query}%`)));
        }

        if (orderID) {
          whereParams.push(or(eq(logAccesosOrders.idOrder, orderID)));
        }
        const [ingresos, cantidadIngresos] = await Promise.all([
          db
            .select({
              id_log_accesos: logAccesosOrders.idLogAccesos,
              id_order: logAccesosOrders.idOrder,
              userName: logAccesosOrders.userName,
              fechaLastIn: logAccesosOrders.fechaLastIn,
            })
            .from(logAccesosOrders)
            .where(and(...whereParams))
            .orderBy(desc(logAccesosOrders.fechaLastIn))
            .limit(pageSize)
            .offset((page - 1) * pageSize),
          db
            .select({
              count: count(),
            })
            .from(logAccesosOrders)
            .where(and(...whereParams))
            .limit(1),
        ]);

        return { ingresos: ingresos, cantidad: cantidadIngresos[0].count };
      } catch (error) {
        console.log("error encontrado matias ", error);
        throw error;
      }
    },
    getCambiosPreciosOrders: async (_parent: any, args: any) => {
      try {
        const query = args.InputFiltersCambioPrecios.queryString;
        const page = args.InputFiltersCambioPrecios.skip;
        const pageSize = args.InputFiltersCambioPrecios.take;
        const whereParams = [];

        if (query) {
          whereParams.push(
            or(
              ilike(logAumentos.aumento, `%${query}%`),
              ilike(logAumentos.idLogAumentos, `%${query}%`),
              ilike(logAumentos.userName, `%${query}%`),
            ),
          );
        }

        const [logCambiosPrecios, cantidad] = await Promise.all([
          db.query.logAumentos.findMany({
            where: and(...whereParams),
            extras: {
              id_log_aumentos: sql`(${logAumentos.idLogAumentos})`.as(
                "id_log_aumentos",
              ),
            },
            limit: pageSize,
            offset: (page - 1) * pageSize,
            orderBy: (logAumentos, { desc }) => [desc(logAumentos.fecha)],
          }),
          db
            .select({
              count: count(),
            })
            .from(logAumentos)
            .where(and(...whereParams))
            .limit(1),
        ]);

        return {
          logCambiosPrecios: logCambiosPrecios,
          cantidad: cantidad[0].count,
        };
      } catch (error) {
        throw error;
      }
    },

    getRecibosByFilters: async (_parent: any, args: any) => {
      try {
        const query = args.InputFiltersRecibo.queryString;
        const queryInt = args.InputFiltersRecibo.queryInt;
        const page = args.InputFiltersRecibo.skip;
        const pageSize = args.InputFiltersRecibo.take;
        const state = args.InputFiltersRecibo.state;
        const whereParams = [];

        if (queryInt) {
          whereParams.push(
            or(
              eq(recibos.idOrder, queryInt),
              eq(recibos.idRecibo, queryInt),
              eq(recibos.total, queryInt),
            ),
          );
        }

        if (state > 0) {
          whereParams.push(and(eq(recibos.idStateRecibo, Number(state))));
        }

        const [recibosEnviados, cantidadRecibos] = await Promise.all([
          db.query.recibos.findMany({
            where: and(...whereParams),
            with: {
              client: {
                extras: {
                  id_client: sql`(${clients.idClient})`.as("id_client"),
                },
              },
            },
            extras: {
              id_recibo: sql`(${recibos.idRecibo})`.as("id_recibo"),
              id_client: sql`(${recibos.idClient})`.as("id_client"),
              id_state_recibo: sql`(${recibos.idStateRecibo})`.as(
                "id_state_recibo",
              ),
              id_order: sql`(${recibos.idOrder})`.as("id_order"),
            },
            limit: pageSize,
            offset: (page - 1) * pageSize,
            orderBy: (recibos, { desc }) => [desc(recibos.fechaCreacion)],
          }),
          db
            .select({
              // count: sql<number>`cast(count(${category.id}) as int)`,
              count: count(),
            })
            .from(recibos)
            .where(and(...whereParams))
            .limit(1),
        ]);

        if (query) {
          const salida = recibosEnviados.filter((recibo) =>
            recibo.client?.userName.toLowerCase().includes(query.toLowerCase()),
          );

          return { recibo: salida, cantidad: salida.length };
        }
        return { recibo: recibosEnviados, cantidad: cantidadRecibos[0].count };
      } catch (error) {
        console.log("error encontrado matias ", error);
        throw error;
      }
    },

    getLogByFilters: async (_parent: any, args: any) => {
      try {
        const query = args.InputFiltersLog.queryString;
        const queryInt = args.InputFiltersLog.queryInt;
        const page = args.InputFiltersLog.skip;
        let pageSize = args.InputFiltersLog.take;
        let cantidadRespuesta;
        const whereParams = [];

        if (queryInt > 0) {
          whereParams.push(or(eq(auditOrder.idOrder, Number(queryInt))));
        }
        let [logs, cantidadLogs] = await Promise.all([
          db
            .select({
              id_auditOrder: auditOrder.idAuditOrder,
              userName: auditOrder.userName,
              id_order: auditOrder.idOrder,
              typeAction: auditOrder.typeAction,
              id_state: auditOrder.idState,
              fecha: auditOrder.fecha,
              typeActionOrder: tablaAccionesLog,
              client_id: auditOrder.clientId,
              client: {
                id_client: clients.idClient,
                userName: clients.userName,
              },
              stateOrder: stateOrder,
              order: {
                id_order: auditOrder.idOrder,
              },
            })
            .from(auditOrder)
            .where(and(...whereParams))
            .leftJoin(stateOrder, eq(stateOrder.id, auditOrder.idState))
            .leftJoin(clients, eq(clients.idClient, auditOrder.clientId))
            .leftJoin(
              tablaAccionesLog,
              eq(tablaAccionesLog.id, auditOrder.typeAction),
            )
            .orderBy(desc(auditOrder.fecha))
            .limit(pageSize)
            .offset((page - 1) * pageSize),
          db
            .select({
              count: count(),
            })
            .from(auditOrder)
            .where(and(...whereParams))
            .limit(1),
        ]);
        cantidadRespuesta = cantidadLogs[0].count;

        if (query) {
          const whereParamsClientFilter = [];
          whereParamsClientFilter.push(
            or(ilike(clients.userName, `%${query}%`)),
          );
          const idBuscado: any = await db
            .select({
              id_client: clients.idClient,
              userName: clients.userName,
            })
            .from(clients)
            .where(and(...whereParamsClientFilter));

          if (idBuscado) {
            logs = logs.filter((log: any) =>
              log.client.userName
                .toLowerCase()
                .includes(String(idBuscado[0].userName).toLowerCase()),
            );

            cantidadRespuesta = logs.length;
          }
        }

        return { logs: logs, cantidad: cantidadRespuesta };
      } catch (error) {
        console.log("error encontrado matias ", error);
        throw error;
      }
    },

    /*
    Forma anterior de hacerlo
       getLogByFilters: async (_parent: any, args: any) => {
      try {
        const query = args.InputFiltersLog.queryString
        const queryInt = args.InputFiltersLog.queryInt
        const page = args.InputFiltersLog.skip
        let pageSize = args.InputFiltersLog.take
        let cantidadRespuesta
        const whereParams = []

        let respQuery: any = []
        if (queryInt > 0) {
          whereParams.push(or(eq(auditOrder.idOrder, Number(queryInt))))
        }
        if (query) {
          pageSize = 100
        }
        const [logs, cantidadLogs] = await Promise.all([
          db.query.auditOrder.findMany({
            where: and(...whereParams),
            extras: {
              id_auditOrder: sql`(${auditOrder.idAuditOrder})`.as(
                'id_auditOrder'
              ),
              id_order: sql`(${auditOrder.idOrder})`.as('id_order'),
              id_state: sql`(${auditOrder.idState})`.as('id_state'),
            },
            with: {
              order: {
                with: {
                  client: {
                    extras: {
                      id_client: sql`(${clients.idClient})`.as('id_client'),
                      id_iva: sql`(${clients.idIva})`.as('id_iva'),
                    },
                  },
                  state: true,
                },
                extras: {
                  id_order: sql`(${order.idOrder})`.as('id_order'),
                  id_client: sql`(${order.idClient})`.as('id_client'),
                },
              },
            },
            limit: pageSize,
            offset: (page - 1) * pageSize,
            orderBy: (auditOrder, { desc }) => [desc(auditOrder.fecha)],
          }),
          db
            .select({
              count: count(),
            })
            .from(auditOrder)
            .where(and(...whereParams))
            .limit(1),
        ])
        cantidadRespuesta = cantidadLogs[0].count

        // esta forma es horrible pero es la unica logica q se se me ocurrio el join devuelve todo en arrays
        let cant = 0
        logs.map(item => {
          const orderRecord = {
            id_order: item.order.idOrder,
            id_client: item.order.idClient,
          }

          const clientRecord = {
            userName: item.order.client?.userName || 'sin nombre',
          }

          const stateRecord = {
            id: item.order.state.id,
            state: item.order.state.state,
          }
          const logReal = {
            id_auditOrder: item.id_auditOrder,
            userName: item.userName,
            id_order: item.idOrder,
            typeAction: item.typeAction,
            id_state: item.id_state,
            fecha: item.fecha,
            order: orderRecord,
            client: clientRecord,
            stateOrder: stateRecord,
          }
          respQuery.push(logReal)
          cant++
        })

        if (query) {
          const whereParamsClientFilter = []
          whereParamsClientFilter.push(
            or(ilike(clients.userName, `%${query}%`))
          )
          const idBuscado: any = await db
            .select({
              id_client: clients.idClient,
              userName: clients.userName,
            })
            .from(clients)
            .where(and(...whereParamsClientFilter))

          if (idBuscado) {
            respQuery = respQuery.filter((log: any) =>
              log.client.userName
                .toLowerCase()
                .includes(String(idBuscado[0].userName).toLowerCase())
            )

            cantidadRespuesta = respQuery.length
          }
        }

        return { logs: respQuery, cantidad: cantidadRespuesta }
      } catch (error) {
        console.log('error encontrado matias ', error)
        throw error
      }
    },*/
    getClientByFilters: async (_parent: any, args: any) => {
      try {
        const query = args.InputFiltersClient.query;
        const page = args.InputFiltersClient.skip;
        const pageSize = args.InputFiltersClient.take;
        const whereParams = [];

        if (query) {
          whereParams.push(
            or(
              ilike(clients.userName, `%${query}%`),
              like(clients.cuit, `%${query}%`),
              ilike(clients.email, `%${query}%`),
              like(clients.nameStore, `%${query}%`),
            ),
          );
        }

        const [clientes, cantidadClientes] = await Promise.all([
          db
            .select({
              id_client: clients.idClient,
              userName: clients.userName,
              nameStore: clients.nameStore,
              id_iva: clients.idIva,
              cuit: clients.cuit,
              province: clients.province,
              city: clients.city,
              phone: clients.phone,
              adress: clients.adress,
              adress_shipping: clients.adressShipping,
              email: clients.email,
              expresso: clients.expresso,
              fechaIngreso: clients.fechaIngreso,
            })
            .from(clients)
            .where(and(...whereParams))
            .orderBy(asc(clients.userName))
            .limit(pageSize)
            .offset((page - 1) * pageSize),
          db
            .select({
              count: count(),
            })
            .from(clients)
            .where(and(...whereParams))
            .limit(1),
        ]);
        return { client: clientes, cantidad: cantidadClientes[0].count };
      } catch (error) {
        console.log("error encontrado matias ", error);
        throw error;
      }
    },
    /*   db
            .select({
              id_order: order.idOrder,
              client: {
                id_client: clients.idClient,
                userName: clients.userName,
                nameStore: clients.nameStore,
                id_iva: clients.idIva,
                cuit: clients.cuit,
                province: clients.province,
                city: clients.city,
                phone: clients.phone,
                adress: clients.adress,
                email: clients.email,
                expresso: clients.expresso,
                fechaIngreso: clients.fechaIngreso,
              },
              vendedor: order.vendedor,
              id_state_order: sql`(${order.idStateOrder})`.as('id_state_order'),
              id_origen_order: sql`(${order.idOrigenOrder})`.as(
                'id_origen_order'
              ),
              cotizador: order.cotizador,
              iva: order.iva,
              subtotal: order.subtotal,
              total: order.total,
              discount: order.discount,
              discountCode: order.discountCode,
              fechaCreacion: order.fechaCreacion,
              fechaEnvio: order.fechaEnvio,
              date_last_modif: order.dateLastModif,
              state: StateOrder,
              recibos: {
                id_recibo: recibos.idRecibo,
                id_order: recibos.idOrder,
                fecha: recibos.fechaCreacion,
                total: recibos.total,
              },
            })
            .from(order)
            .leftJoin(clients, eq(clients.idClient, order.idClient))
            .leftJoin(StateOrder, eq(StateOrder.id, order.idStateOrder))
            .leftJoin(recibos, eq(recibos.idOrder, order.idOrder))
            .where(and(...whereParams))
            .groupBy(
              order.idOrder,
              clients.idClient,
              StateOrder.id,
              recibos.idRecibo
            )
            .orderBy(desc(order.idOrder))
            .limit(pageSize)
            .offset((page - 1) * pageSize),*/

    getOrdersByFilters: async (_parent: any, args: any) => {
      try {
        const query = args.InputFiltersOrder.queryString;
        const queryInt = args.InputFiltersOrder.queryInt;
        const page = args.InputFiltersOrder.skip;
        const pageSize = args.InputFiltersOrder.take;
        const vendedores = args.InputFiltersOrder.vendedor;
        const stateFilter = args.InputFiltersOrder.id_state;
        const idClient = Number(args.InputFiltersOrder?.id_client);
        const whereParams = [];

        if (Array.isArray(stateFilter) && stateFilter.length > 0) {
          if (stateFilter[0] !== 0) {
            whereParams.push(inArray(order.idStateOrder, stateFilter));
          } else {
            whereParams.push(ne(order.idStateOrder, 3));
          }
        }

        if (vendedores && vendedores !== "all") {
          whereParams.push(eq(order.vendedor, vendedores));
        }

        if (!isNaN(idClient) && idClient !== 0) {
          whereParams.push(eq(order.idClient, idClient));
        }

        /* whereParams.forEach((filter, i) => {
          try {
            // Muchos objetos SQL tienen método toSQL() en Drizzle
            const sqlObj = (filter as any).toSQL?.()
            console.log(`Filtro ${i}:`, sqlObj ?? filter)
          } catch {
            console.log(`Filtro ${i}: No se pudo obtener SQL`)
          }
        })
        whereParams.forEach((filter, i) => {
          const params = filter.queryChunks
            .filter((chunk: any) => chunk.constructor.name === 'Param')
            .map((p: any) => p.value)
          console.log(`Filtro ${i} params:`, params)
          console.log(`Filtro ${i} SQL:`, filter.toString())
        })*/
        /*  if (query) {
          whereParams.push(or(ilike(clients.userName, `%${query}%`)))
          
        }*/
        if (queryInt) {
          whereParams.push(
            or(
              eq(order.total, queryInt),
              eq(order.subtotal, Number(queryInt)),
              eq(order.iva, Number(queryInt)),
              eq(order.idOrder, Number(queryInt)),
            ),
          );
        }
        /*  if (query) {
          whereParams.push(ilike(clients.userName, `%${query.toLowerCase()}%`))
        }*/
        const [ordenes, cantidadOrdenes] = await Promise.all([
          db.query.order.findMany({
            where: and(
              //query ? ilike(clients.userName, `%${query}%`) : undefined,
              ...whereParams,
            ),
            columns: {
              idOrder: false,
              idStateOrder: false,
              idOrigenOrder: false,
            },
            with: {
              state: true,
              client: {
                extras: {
                  id_client: sql`(${clients.idClient})`.as("id_client"),
                  id_iva: sql`(${clients.idIva})`.as("id_iva"),
                },
              },
              pagosRecibos: {
                extras: {
                  id_recibo: sql`(${recibos.idRecibo})`.as("id_recibo"),
                  id_client: sql`(${recibos.idClient})`.as("id_client"),
                  id_state_recibo: sql`(${recibos.idStateRecibo})`.as(
                    "id_state_recibo",
                  ),
                  id_order: sql`(${recibos.idOrder})`.as("id_order"),
                  total: sql`(${recibos.total})`.as("total"),
                },
              },
            },
            limit: pageSize,
            offset: (page - 1) * pageSize,
            orderBy: (order, { desc }) => [desc(order.fechaCreacion)],
            extras: {
              id_order: sql`(${order.idOrder})`.as("id_order"),
              id_client: sql`(${order.idClient})`.as("id_client"),
              id_state_order: sql`(${order.idStateOrder})`.as("id_state_order"),
              id_origen_order: sql`(${order.idOrigenOrder})`.as(
                "id_origen_order",
              ),
            },
          }),
          db
            .select({
              count: count(),
            })
            .from(order)
            .leftJoin(clients, eq(clients.idClient, order.idClient))
            .leftJoin(stateOrder, eq(stateOrder.id, order.idStateOrder))
            .where(and(...whereParams))
            .limit(1),
        ]);

        if (query) {
          const salida = ordenes.filter((order) =>
            order.client?.userName.toLowerCase().includes(query.toLowerCase()),
          );

          return { order: salida, cantidad: salida.length };
        }

        return { order: ordenes, cantidad: cantidadOrdenes[0].count };
      } catch (error) {
        console.log("error encontrado matias ", error);
        throw error;
      }
    },

    getClientByCuit: async (_parent: any, args: any, context: any) => {
      try {
        if (args.id_client !== null) {
          const cliente = await db
            .select({
              id_client: clients.idClient,
              userName: clients.userName,
              nameStore: clients.nameStore,
              id_iva: clients.idIva,
              cuit: clients.cuit,
              province: clients.province,
              city: clients.city,
              phone: clients.phone,
              adress: clients.adress,
              adress_shipping: clients.adressShipping,
              email: clients.email,
              expresso: clients.expresso,
              fechaIngreso: clients.fechaIngreso,
            })
            .from(clients)
            .where(eq(clients.cuit, String(args.cuit)));

          return cliente;
        } else {
          return "sin cliente";
        }
      } catch (error) {
        throw error;
      }
    },

    getArmadoOrderById: async (_parent: any, args: any) => {
      try {
        const orderArmado = await db
          .select({
            id_detalle_armado: ordenArmado.idDetalleArmado,
            id_order: ordenArmado.idOrder,
            pallet: ordenArmado.pallet,
            cantidad_bultos: ordenArmado.cantidadBultos,
            preparo: ordenArmado.preparo,
            fecha_preparo: ordenArmado.fechaPreparo,
            hora_preparo: ordenArmado.horaPreparo,
            sector: ordenArmado.sector,
            controlo: ordenArmado.controlo,
            embalo: ordenArmado.embalo,
            fecha_embalo: ordenArmado.fechaEmbalo,
            hora_embalo: ordenArmado.horaEmbalo,
            control_mercaderia: ordenArmado.controlMercaderia,
            observaciones: ordenArmado.observaciones,
          })
          .from(ordenArmado)
          .where(eq(ordenArmado.idOrder, Number(args.id_order)));

        return orderArmado;
      } catch (error) {
        throw error;
      }
    },

    getReporteByDate: async (_parent: any, args: any) => {
      try {
        const whereParamsOrder = [];
        const whereParamsAudit = [];

        const fechaInicio = new Date(args.fechaInicio);
        const fechaFin = new Date(args.fechaFin);

        const diffTime = Math.abs(fechaFin.getTime() - fechaInicio.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 3600 * 24)); // Diferencia en días

        if (args.fechaInicio) {
          whereParamsAudit.push(
            gte(auditOrder.fecha, new Date(args.fechaInicio.toString())),
          );
          whereParamsOrder.push(
            gte(order.fechaCreacion, new Date(args.fechaInicio.toString())),
          );
        }

        if (args.fechaFin) {
          whereParamsAudit.push(
            lte(auditOrder.fecha, new Date(args.fechaFin.toString())),
          );
          whereParamsOrder.push(
            lte(order.fechaCreacion, new Date(args.fechaFin.toString())),
          );
        }

        const ingresados = await db
          .select({
            count: count(),
          })
          .from(order)
          .where(and(...whereParamsOrder))
          .limit(1);

        const estados = await db.query.stateOrder.findMany({
          where: inArray(stateOrder.id, [7, 9, 10, 13]),
        });

        let groupByClause =
          diffDays <= 7
            ? sql`TO_CHAR(DATE(${auditOrder.fecha}), 'Day')` // Agrupar por día de la semana
            : sql`TO_CHAR(DATE(${auditOrder.fecha}), 'Month')`; // Agrupar por mes

        const cantidades: any[] = await db
          .select({
            summaryDate: groupByClause,
            cantidad: count(auditOrder.idAuditOrder),
            typeAction: auditOrder.typeAction,
          })
          .from(auditOrder)
          .where(and(...whereParamsAudit))
          .groupBy(groupByClause, auditOrder.typeAction)
          .orderBy(desc(groupByClause));

        let acc: any = {};

        cantidades.map((item) => {
          const cleanedDate = String(item.summaryDate).trim();

          let fechaElegida = cleanedDate;
          console.log(cleanedDate);
          if (diffDays <= 7) {
            // Si agrupamos por día de la semana
            switch (cleanedDate) {
              case "Monday":
                fechaElegida = "Lunes";
                break;
              case "Tuesday":
                fechaElegida = "Martes";
                break;
              case "Wednesday":
                fechaElegida = "Miércoles";
                break;
              case "Thursday":
                fechaElegida = "Jueves";
                break;
              case "Friday":
                fechaElegida = "Viernes";
                break;
              case "Saturday":
                fechaElegida = "Sábado";
                break;
              case "Sunday":
                fechaElegida = "Domingo";
                break;
            }
          } else {
            // Si agrupamos por mes
            switch (cleanedDate) {
              case "January":
                fechaElegida = "Enero";
                break;
              case "February":
                fechaElegida = "Febrero";
                break;
              case "March":
                fechaElegida = "Marzo";
                break;
              case "April":
                fechaElegida = "Abril";
                break;
              case "May":
                fechaElegida = "Mayo";
                break;
              case "June":
                fechaElegida = "Junio";
                break;
              case "July":
                fechaElegida = "Julio";
                break;
              case "August":
                fechaElegida = "Agosto";
                break;
              case "September":
                fechaElegida = "Septiembre";
                break;
              case "October":
                fechaElegida = "Octubre";
                break;
              case "November":
                fechaElegida = "Noviembre";
                break;
              case "December":
                fechaElegida = "Diciembre";
                break;
            }
          }
          // Si no existe una entrada para la fecha en el acumulador, créala
          if (!acc[fechaElegida]) {
            acc[fechaElegida] = [];
          }

          let estadoInterpretado = "";
          let estadoString;
          estados.map((estado) => {
            if (item.typeAction === estado.id) {
              estadoString = estado.state;
            }
          });

          if (estadoString) {
            switch (estadoString) {
              case "PREPARACION":
                estadoInterpretado = "CONFIRMADOS";
                break;
              case "FACTURACION":
                estadoInterpretado = "PREPARADOS";
                break;
              case "PENDIENTE ENTREGA":
                estadoInterpretado = "FACTURADOS";
                break;
              case "FINALIZADO":
                estadoInterpretado = "ENTREGADOS";
                break;
            }
          }

          // Agregar el resultado al acumulador
          acc[fechaElegida].push({
            cant: Number(item.cantidad),
            estado: estadoInterpretado,
          });
        }, {});
        let result;
        if (diffDays <= 7) {
          const daysOrder = [
            "Lunes",
            "Martes",
            "Miercoles",
            "Jueves",
            "Viernes",
            "Sabado",
            "Domingo",
          ];
          result = Object.keys(acc).map((summaryDate: any) => ({
            month: summaryDate,
            data: acc[summaryDate],
          }));
          result.sort(
            (a, b) => daysOrder.indexOf(a.month) - daysOrder.indexOf(b.month),
          );
        } else {
          const monthOrder = [
            "Enero",
            "Febrero",
            "Marzo",
            "Abril",
            "Mayo",
            "Junio",
            "Julio",
            "Agosto",
            "Septiembre",
            "Octubre",
            "Noviembre",
            "Diciembre",
          ];
          result = Object.keys(acc).map((summaryDate: any) => ({
            month: summaryDate,
            data: acc[summaryDate],
          }));
          result.sort(
            (a, b) => monthOrder.indexOf(a.month) - monthOrder.indexOf(b.month),
          );
        }

        return {
          cantidadIngresados: ingresados[0].count,
          cantidadesArray: result,
        };
      } catch (error) {
        console.log(error);
        throw error;
      }
    },

    getClientById: async (_parent: any, args: any, context: any) => {
      try {
        if (args.id_client !== null) {
          const cliente = await db
            .select({
              id_client: clients.idClient,
              userName: clients.userName,
              nameStore: clients.nameStore,
              id_iva: clients.idIva,
              cuit: clients.cuit,
              province: clients.province,
              city: clients.city,
              phone: clients.phone,
              adress: clients.adress,
              adress_shipping: clients.adressShipping,
              email: clients.email,
              expresso: clients.expresso,
              fechaIngreso: clients.fechaIngreso,
            })
            .from(clients)
            .where(eq(clients.idClient, parseInt(args.id_client)));

          return cliente;
        } else {
          return "sin cliente";
        }
      } catch (error) {
        throw error;
      }
    },

    getUserById: async (_parent: any, args: any) => {
      try {
        if (args.id_user !== null) {
          const userDetaill = await db.query.user.findMany({
            //excluimos algunas columnas para no mandar info al pedo
            columns: {
              idUser: false,
              idProfile: false,
              fechaCreacion: false,
            },
            where: eq(user.idUser, parseInt(args.id_user)),
            with: {
              profile: {
                extras: {
                  id_profile: sql`(${profile.idProfile})`.as("id_profile"),
                },
                columns: {
                  idProfile: false,
                },
              },
            },
            extras: {
              id_user: sql`(${user.idUser})`.as("id_user"),
              id_profile: sql`(${user.idProfile})`.as("id_profile"),
              id_state_user: sql`(${user.idStateUser})`.as("id_state_user"),
              fecha_creacion: sql`(${user.fechaCreacion})`.as("fecha_creacion"),
            },
          });
          return userDetaill[0];
        } else {
          return "sin usuario";
        }
      } catch (error) {
        throw error;
      }
    },

    getPricesProducts: async (args: any, context: any) => {
      try {
        return await db
          .select({
            id: product.id,
            name: product.name,
            id_state: product.idState,
            id_category: product.idCategory,
            description: product.description,
            state: stateProduct,
            category: category,
            code_bar: product.codeBar,
            avaiable: product.avaiable,
            price: product.price,
            stock: product.stock,
          })
          .from(product)
          .leftJoin(stateProduct, eq(product.idState, stateProduct.id))
          .leftJoin(category, eq(product.idCategory, category.id))
          .where(inArray(product.name, context.products));
      } catch (error) {
        console.error("error al consultar array de productos", error);
        //   mensajeLog.loguear('error', context + ' ' + error);
        return "productos no encontrados";
      }
    },
    getProductById: async (_parent: any, args: any) => {
      try {
        return await db
          .select({
            id: product.id,
            name: product.name,
            price: product.price,
            id_state: product.idState,
            id_category: product.idCategory,
            description: product.description,
            code_bar: product.codeBar,
            avaiable: product.avaiable,
            stock: product.stock,
            category: category,
            state: stateProduct,
          })
          .from(product)
          .leftJoin(stateProduct, eq(product.idState, stateProduct.id))
          .leftJoin(category, eq(product.idCategory, category.id))
          .where(eq(product.id, args.id));
      } catch (error) {
        throw error;
      }
    },

    getReciboById: async (_parent: any, args: any) => {
      try {
        let result = await db
          .select({
            id_recibo: recibos.idRecibo,
            id_client: recibos.idClient,
            id_order: recibos.idOrder,
            vendedor: recibos.vendedor,
            id_state_recibo: recibos.idStateRecibo,
            total: recibos.total,
            pagador: recibos.pagador,
            fechaCreacion: recibos.fechaCreacion,
            observacion: recibos.observacion,
            client: clients,
            items_detaill: {
              id_detalle_recibo: detaillRecibo.idDetalleRecibo,
              id_recibo: detaillRecibo.idRecibo,
              id_order: detaillRecibo.idOrder,
              id_tipo_pago: detaillRecibo.idTipoPago,
              banco: detaillRecibo.banco,
              nro_cheque: detaillRecibo.nroCheque,
              monto: detaillRecibo.monto,
            },
            state: stateRecibo,
          })
          .from(recibos)
          .where(eq(recibos.idRecibo, Number(args.id_recibo)))
          .leftJoin(stateRecibo, eq(recibos.idStateRecibo, stateRecibo.idState))
          .leftJoin(clients, eq(recibos.idClient, clients.idClient))
          .leftJoin(
            detaillRecibo,
            eq(recibos.idRecibo, detaillRecibo.idRecibo),
          );

        const arrayItems: any[] = [];

        // Iterar sobre los resultados y agregar los detalles al array
        result.forEach((item) => {
          if (item.items_detaill) {
            arrayItems.push(item.items_detaill); // Aquí añadimos los items_detaill
          }
        });

        // Construir la salida con los datos estructurados
        const salida = {
          id_recibo: result[0].id_recibo,
          id_client: result[0].id_client,
          id_order: result[0].id_order,
          vendedor: result[0].vendedor,
          id_state_recibo: result[0].id_state_recibo,
          total: result[0].total,
          pagador: result[0].pagador,
          fechaCreacion: result[0].fechaCreacion,
          observacion: result[0].observacion,
          client: result[0].client,
          items_detaill: arrayItems, // Este campo ahora es un array con los items
          state: result[0].state,
        };

        return salida;
      } catch (error) {
        throw error;
      }
    },

    getProductsByCategory: async (_parent: any, args: any) => {
      try {
        if (args.id_category) {
          return await db
            .select({
              id: product.id,
              name: product.name,
              price: product.price,
              id_state: product.idState,
              id_category: product.idCategory,
              description: product.description,
              code_bar: product.codeBar,
              avaiable: product.avaiable,
              stock: product.stock,
              category: category,
              state: stateProduct,
            })
            .from(product)
            .leftJoin(stateProduct, eq(product.idState, stateProduct.id))
            .leftJoin(category, eq(product.idCategory, category.id))
            .where(eq(product.idCategory, args.id_category));
        }
      } catch (error) {
        throw error;
      }
    },

    getCategoryById: async (_parent: any, args: any) => {
      try {
        return await db
          .select({
            id: category.id,
            category: category.category,
            order_location: category.orderLocation,
          })
          .from(category)
          .where(eq(category.id, args.id));
      } catch (error) {
        throw error;
      }
    },

    getOrders: async (_parent: any, args: any) => {
      try {
        return await db.query.order.findMany({
          //excluimos algunas columnas para no mandar info al pedo
          columns: {
            idOrder: false,
            idClient: false,
            idStateOrder: false,
          },
          orderBy: (order, { desc }) => [desc(order.idOrder)],
          with: {
            items_detaill: {
              extras: {
                id_detaill_order: sql`(${orderDetail.idDetaillOrder})`.as(
                  "id_detaill_order",
                ),
                order_id: sql`(${orderDetail.orderId})`.as("order_id"),
                price: sql`(${orderDetail.priceDetail})`.as("price"),
                product_id: sql`(${orderDetail.productId})`.as("product_id"),
              },
            },
            state: true,
            client: {
              extras: {
                fechaIngreso: sql`(${clients.fechaIngreso})`.as("fechaIngreso"),
                id_iva: sql`(${clients.idIva})`.as("id_iva"),
              },
            },
          },
          extras: {
            id_order: sql`(${order.idOrder})`.as("id_order"),
            id_client: sql`(${order.idClient})`.as("id_client"),
            id_state_order: sql`(${order.idStateOrder})`.as("id_state_order"),
            date_last_modif: sql`(${order.dateLastModif})`.as(
              "date_last_modif",
            ),
            notes_observations: sql`(${order.notesObservations})`.as(
              "notes_observations",
            ),
            id_origen_order: sql`(${order.idOrigenOrder})`.as(
              "id_origen_order",
            ),
          },
        });
      } catch (error) {
        throw error;
      }
    },

    getOrdersHeaders: async (_parent: any, args: any) => {
      try {
        return await db
          .select({
            id_order: order.idOrder,
            id_client: order.idClient,
            vendedor: order.vendedor,
            cotizador: order.cotizador,
            id_state_order: order.idStateOrder,
            state: stateOrder,
            id_origen_order: order.idOrigenOrder,
            iva: order.iva,
            subtotal: order.subtotal,
            total: order.total,
            discount: order.discount,
            discountCode: order.discountCode,
            fechaCreacion: order.fechaCreacion,
            fechaEnvio: order.fechaEnvio,
            date_last_modif: order.dateLastModif,
            notes_observations: order.notesObservations,
            client: clients,
          })
          .from(order)
          .leftJoin(stateOrder, eq(order.idStateOrder, stateOrder.id))
          .leftJoin(clients, eq(order.idClient, clients.idClient))
          .orderBy(desc(order.idOrder));
      } catch (error) {
        throw error;
      }
    },

    getOrdersHeadersByState: async (_parent: any, args: any) => {
      try {
        return await db
          .select({
            id_order: order.idOrder,
            id_client: order.idClient,
            vendedor: order.vendedor,
            cotizador: order.cotizador,
            id_state_order: order.idStateOrder,
            state: stateOrder,
            id_origen_order: order.idOrigenOrder,
            iva: order.iva,
            subtotal: order.subtotal,
            total: order.total,
            discount: order.discount,
            discountCode: order.discountCode,
            fechaCreacion: order.fechaCreacion,
            fechaEnvio: order.fechaEnvio,
            date_last_modif: order.dateLastModif,
            notes_observations: order.notesObservations,
            client: clients,
          })
          .from(order)
          .leftJoin(stateOrder, eq(order.idStateOrder, stateOrder.id))
          .leftJoin(clients, eq(order.idClient, clients.idClient))
          .where(eq(order.idStateOrder, args.id_state))
          .orderBy(desc(order.idOrder));
      } catch (error) {
        throw error;
      }
    },
    getOrdersByStateOnlyHeadersReport: async (_parent: any, args: any) => {
      try {
        const fechaIngreso = new Date(args.fechaIngreso.toString());
        const fechaFin = new Date(args.fechaFin.toString());

        const query = db
          .select({
            id_order: order.idOrder,
            id_client: order.idClient,
            id_state_order: order.idStateOrder,
            state: stateOrder,
            id_origen_order: order.idOrigenOrder,
            iva: order.iva,
            subtotal: order.subtotal,
            total: order.total,
            fechaCreacion: order.fechaCreacion,
            fechaEnvio: order.fechaEnvio,
            date_last_modif: order.dateLastModif,
          })
          .from(order)
          .leftJoin(stateOrder, eq(order.idStateOrder, stateOrder.id));
        if (args.id_state !== 0) {
          query.where(
            and(
              eq(order.idStateOrder, args.id_state),
              gte(order.fechaCreacion, fechaIngreso),
              lte(order.fechaCreacion, fechaFin),
            ),
          );
        }

        if (args.id_state === 0) {
          query.where(
            and(
              gte(order.fechaCreacion, fechaIngreso),
              lte(order.fechaCreacion, fechaFin),
            ),
          );
        }

        const salida = await query.orderBy(desc(order.idOrder));

        return salida; // Devuelve el array final
      } catch (error) {
        console.error("Error fetching orders:", error);
        throw error; // Lanza el error original para ver el detalle
      }
    },
    getOrdersByStateDateFiltered: async (_parent: any, args: any) => {
      try {
        const fechaIngreso = new Date(args.fechaIngreso.toString());
        const fechaFin = new Date(args.fechaFin.toString());

        const query = db
          .select({
            id_order: order.idOrder,
            id_client: order.idClient,
            vendedor: order.vendedor,
            cotizador: order.cotizador,
            id_state_order: order.idStateOrder,
            state: stateOrder,
            id_origen_order: order.idOrigenOrder,
            iva: order.iva,
            subtotal: order.subtotal,
            total: order.total,
            discount: order.discount,
            discountCode: order.discountCode,
            fechaCreacion: order.fechaCreacion,
            fechaEnvio: order.fechaEnvio,
            date_last_modif: order.dateLastModif,
            notes_observations: order.notesObservations,
            items_detaill: orderDetail,
            client: clients,
            pagosRecibos: recibos,
          })
          .from(order)
          .leftJoin(orderDetail, eq(order.idOrder, orderDetail.orderId))
          .leftJoin(stateOrder, eq(order.idStateOrder, stateOrder.id))
          .leftJoin(clients, eq(order.idClient, clients.idClient))
          .leftJoin(recibos, eq(order.idOrder, recibos.idOrder));

        if (args.id_state !== 0) {
          query.where(
            and(
              eq(order.idStateOrder, args.id_state),
              gte(order.fechaCreacion, fechaIngreso),
              lte(order.fechaCreacion, fechaFin),
            ),
          );
        }

        if (args.id_state === 0) {
          query.where(
            and(
              gte(order.fechaCreacion, fechaIngreso),
              lte(order.fechaCreacion, fechaFin),
            ),
          );
        }

        const salida = await query.orderBy(desc(order.idOrder));

        const arrayFinal: any = [];

        if (salida && salida.length > 0) {
          const groupedItems: any = {};

          salida.forEach((item) => {
            const arrayItems = {
              id_detaill_order: item.items_detaill?.idDetaillOrder,
              order_id: item.items_detaill?.orderId,
              product_id: item.items_detaill?.productId,
              name: item.items_detaill?.name,
              price: item.items_detaill?.priceDetail,
              quantity: item.items_detaill?.quantity,
            };

            const orderId = item.id_order;
            let itemPagos: any;
            if (item.pagosRecibos) {
              itemPagos = {
                id_recibo: item.pagosRecibos.idRecibo,
                id_client: item.pagosRecibos.idClient,
                id_order: item.pagosRecibos.idOrder,
                total: item.pagosRecibos.total,
                id_state_recibo: item.pagosRecibos.idStateRecibo,
              };
            }
            if (!groupedItems[orderId]) {
              groupedItems[orderId] = {
                id_order: orderId,
                id_client: item.id_client,
                vendedor: item.vendedor,
                cotizador: item.cotizador,
                id_state_order: item.id_state_order,
                state: item.state,
                id_origen_order: item.id_origen_order,
                iva: item.iva,
                subtotal: item.subtotal,
                total: item.total,
                discount: item.discount,
                discountCode: item.discountCode,
                fechaCreacion: item.fechaCreacion,
                fechaEnvio: item.fechaEnvio,
                date_last_modif: item.date_last_modif,
                notes_observations: item.notes_observations,
                items_detaill: [], // Inicializa como array
                client: item.client,
                pagosRecibos: item.pagosRecibos ? [itemPagos] : [], // Asegúrate de que sea un array
              };
            }

            groupedItems[orderId].items_detaill.push(arrayItems);
          });

          Object.values(groupedItems).forEach((order) => {
            arrayFinal.push(order);
          });
        }

        return arrayFinal; // Devuelve el array final
      } catch (error) {
        console.log(`Error fetching orders:`, error);
        throw new Error("Failed to fetch orders");
      }
    },
    getRecibos: async (_parent: any, args: any) => {
      try {
        const Result: any = [];
        const recibosSinFiltrar = await db
          .select({
            id_recibo: recibos.idRecibo,
            id_client: recibos.idClient,
            id_order: recibos.idOrder,
            vendedor: recibos.vendedor,
            id_state_recibo: recibos.idStateRecibo,
            total: recibos.total,
            pagador: recibos.pagador,
            fechaCreacion: recibos.fechaCreacion,
            observacion: recibos.observacion,
            client: {
              id_client: clients.idClient,
              userName: clients.userName,
              nameStore: clients.nameStore,
              id_iva: clients.idIva,
              cuit: clients.cuit,
              province: clients?.province,
              city: clients.city,
              phone: clients.phone,
              adress: clients.adress,
              adress_shipping: clients.adressShipping,
              email: clients.email,
              expresso: clients.expresso,
              fechaIngreso: clients.fechaIngreso,
            },
            //items_detaill: detaillRecibo,
            items_detaill: Result,
            state: stateRecibo,
          })
          .from(recibos)
          .leftJoin(stateRecibo, eq(recibos.idStateRecibo, stateRecibo.idState))
          .leftJoin(clients, eq(recibos.idClient, clients.idClient))
          .leftJoin(detaillRecibo, eq(recibos.idRecibo, detaillRecibo.idRecibo))
          .where(eq(recibos.idStateRecibo, args.id_state))
          .orderBy(desc(recibos.fechaCreacion));

        return recibosSinFiltrar;
      } catch (error) {
        throw error;
      }
    },

    getRecibosByDateFilter: async (_parent: any, args: any) => {
      try {
        return await db
          .select({
            id_recibo: recibos.idRecibo,
            id_client: recibos.idClient,
            id_order: recibos.idOrder,
            vendedor: recibos.vendedor,
            id_state_recibo: recibos.idStateRecibo,
            total: recibos.total,
            pagador: recibos.pagador,
            fechaCreacion: recibos.fechaCreacion,
            observacion: recibos.observacion,
            client: {
              id_client: clients.idClient,
              userName: clients.userName,
              nameStore: clients.nameStore,
              id_iva: clients.idIva,
              cuit: clients.cuit,
              province: clients?.province,
              city: clients.city,
              phone: clients.phone,
              adress: clients.adress,
              adress_shipping: clients.adressShipping,
              email: clients.email,
              expresso: clients.expresso,
              fechaIngreso: clients.fechaIngreso,
            },
            items_detaill: {
              id_detalle_recibo: detaillRecibo.idDetalleRecibo,
              id_recibo: detaillRecibo.idRecibo,
              id_order: detaillRecibo.idOrder,
              id_tipo_pago: detaillRecibo.idTipoPago,
              banco: detaillRecibo.banco,
              nro_cheque: detaillRecibo.nroCheque,
              monto: detaillRecibo.monto,
            },
            state: stateRecibo,
          })
          .from(recibos)

          .leftJoin(stateRecibo, eq(recibos.idStateRecibo, stateRecibo.idState))
          .leftJoin(clients, eq(recibos.idClient, clients.idClient))
          .leftJoin(detaillRecibo, eq(recibos.idRecibo, detaillRecibo.idRecibo))

          .where(
            and(
              eq(recibos.idStateRecibo, Number(args.id_state)),
              gte(
                recibos.fechaCreacion,
                new Date(args.fechaIngreso.toString()),
              ),
              lte(recibos.fechaCreacion, new Date(args.fechaFin.toString())),
            ),
          )

          .orderBy(desc(recibos.fechaCreacion));
      } catch (error) {
        throw error;
      }
    },

    getOrdersByState: async (_parent: any, args: any) => {
      try {
        let ordenes = null;
        if (args.id_state !== 0) {
          ordenes = await db.query.order.findMany({
            where: eq(order.idStateOrder, args.id_state),
            with: {
              client: {
                extras: {
                  id_client: sql`(${clients.idClient})`.as("id_client"),
                },
              },
              state: true,
              items_detaill: {
                extras: {
                  id_detaill_order: sql`(${orderDetail.idDetaillOrder})`.as(
                    "id_detaill_order",
                  ),
                  order_id: sql`(${orderDetail.orderId})`.as("order_id"),
                  product_id: sql`(${orderDetail.productId})`.as("product_id"),
                  price: sql`(${orderDetail.priceDetail})`.as("price"),
                },
              },
            },
            extras: {
              id_order: sql`(${order.idOrder})`.as("id_order"),
              id_client: sql`(${order.idClient})`.as("id_client"),
              id_state_order: sql`(${order.idStateOrder})`.as("id_state_order"),
              id_origen_order: sql`(${order.idOrigenOrder})`.as(
                "id_origen_order",
              ),
              date_last_modif: sql`(${order.dateLastModif})`.as(
                "date_last_modif",
              ),
              notes_observations: sql`(${order.notesObservations})`.as(
                "notes_observations",
              ),
            },
            orderBy: (order, { desc }) => [desc(order.idOrder)],
          });
        } else {
          ordenes = await db
            .select()
            .from(order)
            .leftJoin(orderDetail, eq(order.idOrder, orderDetail.orderId))
            .leftJoin(stateOrder, eq(order.idStateOrder, stateOrder.id))
            .leftJoin(clients, eq(order.idClient, clients.idClient))
            .orderBy(desc(order.idOrder));
        }
        return ordenes;
      } catch (error) {
        throw error;
      }
    },

    getOrdersByClient: async (_parent: any, args: any) => {
      try {
        const idClient = args.InputFiltersIdClient.id_client;
        const page = args.InputFiltersIdClient.skip;
        const pageSize = args.InputFiltersIdClient.take;
        const [ordenes, cantidadOrdenes] = await Promise.all([
          db.query.order.findMany({
            where: eq(order.idClient, Number(idClient)),
            columns: {
              idOrder: false,
              idClient: false,
              idStateOrder: false,
              idOrigenOrder: false,
            },
            with: {
              client: {
                extras: {
                  id_client: sql`(${clients.idClient})`.as("id_client"),
                  id_iva: sql`(${clients.idIva})`.as("id_iva"),
                },
              },
            },
            limit: pageSize,
            offset: (page - 1) * pageSize,
            orderBy: (order, { desc }) => [desc(order.fechaCreacion)],
            extras: {
              id_order: sql`(${order.idOrder})`.as("id_order"),
              id_client: sql`(${order.idClient})`.as("id_client"),
              id_state_order: sql`(${order.idStateOrder})`.as("id_state_order"),
              id_origen_order: sql`(${order.idOrigenOrder})`.as(
                "id_origen_order",
              ),
            },
          }),
          db
            .select({
              count: count(),
            })
            .from(order)
            .where(eq(order.idClient, Number(idClient)))
            .limit(1),
        ]);

        return { order: ordenes, cantidad: cantidadOrdenes[0].count };
      } catch (error) {
        console.log("error encontrado matias ", error);
        throw error;
      }
    },

    getQuantityOrderByState: async (_parent: any, args: any) => {
      try {
        const vendedores = args.vendedor;
        const whereParams = [];
        if (vendedores !== "all") {
          whereParams.push(eq(order.vendedor, vendedores));
        }
        return await db
          .select({
            cantidades: count(order.idOrder),
            estado: stateOrder.state,
          })
          .from(order)
          .leftJoin(stateOrder, eq(order.idStateOrder, stateOrder.id))
          .where(and(...whereParams))
          .groupBy(stateOrder.state)
          .orderBy(desc(count(order.idOrder)));
      } catch (error) {
        console.log(error);
        throw error;
      }
    },
    getReportTop20SalesProducts: async (_parent: any, args: any) => {
      try {
        const whereParams = [];
        whereParams.push(eq(order.idStateOrder, 10));
        if (args.fechaInicio) {
          whereParams.push(
            gte(order.fechaCreacion, new Date(args.fechaInicio.toString())),
          );
        }

        if (args.fechaFin) {
          whereParams.push(
            lte(order.fechaCreacion, new Date(args.fechaFin.toString())),
          );
        }
        const [arrayTop20, arrayTodos, ventasTotales] = await Promise.all([
          db
            .select({
              cantidades: count(orderDetail.quantity),
              articulo: product.name,
            })
            .from(order)
            .leftJoin(orderDetail, eq(orderDetail.orderId, order.idOrder))
            .leftJoin(product, eq(product.id, orderDetail.productId))
            .where(and(...whereParams))
            .groupBy(product.name)
            .limit(20)
            .orderBy(desc(count(orderDetail.quantity))),
          db
            .select({
              cantidades: count(orderDetail.quantity),
              articulo: product.name,
            })
            .from(order)
            .leftJoin(orderDetail, eq(orderDetail.orderId, order.idOrder))
            .leftJoin(product, eq(product.id, orderDetail.productId))
            .where(and(...whereParams))
            .groupBy(product.name)
            .orderBy(desc(count(orderDetail.quantity))),

          db
            .select({
              ventasXmes: sql`SUM (${order.subtotal})`.as("subtotal"),
              summaryDate: sql`TO_CHAR(${order.fechaCreacion}, 'YYYY-MM')`,
            })
            .from(order)
            .where(and(...whereParams))
            .groupBy(sql`TO_CHAR(${order.fechaCreacion}, 'YYYY-MM')`) // Group by year and month
            .orderBy(asc(sql`TO_CHAR(${order.fechaCreacion}, 'YYYY-MM')`)),
        ]);

        return {
          arrayTop20: arrayTop20,
          arrayTodos: arrayTodos,
          ventasTotales: ventasTotales,
        };
      } catch (error) {
        console.log(error);
        throw error;
      }
    },

    getSalesByArticleXMonth: async (_parent: any, args: any) => {
      try {
        const whereParams = [];
        whereParams.push(inArray(order.idStateOrder, [10]));

        if (args.fechaInicio) {
          whereParams.push(
            gte(order.fechaCreacion, new Date(args.fechaInicio.toString())),
          );
        }

        if (args.fechaFin) {
          whereParams.push(
            lte(order.fechaCreacion, new Date(args.fechaFin.toString())),
          );
        }

        if (args.product) {
          // Traemos el producto que nos pasaron por name
          let productQuery: ProductSelect[] = await db
            .select()
            .from(product)
            .where(eq(product.name, String(args.product)));

          if (productQuery.length > 0) {
            whereParams.push(
              eq(orderDetail.productId, Number(productQuery[0].id)),
            );

            // Consulta para obtener ventas por mes
            const salesData = await db
              .select({
                cantidad: sql`SUM(${orderDetail.quantity})`.as("cantidades"),
                mes: sql`TO_CHAR(${order.fechaCreacion}, 'YYYY-MM')`.as("mes"),
              })
              .from(order)
              .leftJoin(orderDetail, eq(orderDetail.orderId, order.idOrder))
              .leftJoin(product, eq(product.id, orderDetail.productId))
              .where(and(...whereParams))
              .groupBy(sql`TO_CHAR(${order.fechaCreacion}, 'YYYY-MM')`) // Agrupar por mes
              .orderBy(asc(sql`TO_CHAR(${order.fechaCreacion}, 'YYYY-MM')`));

            // Ahora vamos a crear todos los meses en el rango de fechas
            let monthsInPeriod = [];
            const startDate = new Date(args.fechaInicio);
            const endDate = new Date(args.fechaFin);
            let currentMonth = new Date(startDate);

            // Generar todos los meses en el rango de fechas
            while (currentMonth <= endDate) {
              const monthString = currentMonth.toISOString().slice(0, 7); // 'YYYY-MM'
              const existingMonth = salesData.find(
                (data) => data.mes === monthString,
              );

              if (existingMonth) {
                monthsInPeriod.push({
                  month: existingMonth.mes,
                  quantity: existingMonth.cantidad,
                });
              } else {
                monthsInPeriod.push({
                  month: monthString,
                  quantity: 0, // No hay ventas en este mes
                });
              }

              // Avanzar al siguiente mes
              currentMonth.setMonth(currentMonth.getMonth() + 1);
            }

            // Aquí retornamos el array de meses con ventas, o cero si no hubo ventas
            return monthsInPeriod;
          } else {
            // Si no se encuentra el producto, retornamos un array vacío
            return [];
          }
        } else {
          // Si no se pasa el nombre del producto, retornamos un array vacío
          return [];
        }
      } catch (error) {
        console.error("Error en getSalesByArticleXMonth:", error);
        throw error;
      }
    },
    getReportArticleSaleBy: async (_parent: any, args: any) => {
      try {
        const whereParams = [];
        whereParams.push(inArray(order.idStateOrder, [9, 10, 13, 14]));

        if (args.fechaInicio) {
          whereParams.push(
            gte(order.fechaCreacion, new Date(args.fechaInicio.toString())),
          );
        }

        if (args.fechaFin) {
          whereParams.push(
            lte(order.fechaCreacion, new Date(args.fechaFin.toString())),
          );
        }

        whereParams.push(eq(orderDetail.productId, Number(args.id)));
        const [resumenVentas, detalleVentas] = await Promise.all([
          db
            .select({
              cantidades: sql`SUM (${orderDetail.quantity})`.as("cantidades"),
              mes: sql`TO_CHAR(${order.fechaCreacion}, 'YYYY-MM')`.as("mes"),
            })
            .from(order)
            .leftJoin(orderDetail, eq(orderDetail.orderId, order.idOrder))
            .leftJoin(product, eq(product.id, orderDetail.productId))
            .where(and(...whereParams))
            .groupBy(sql`TO_CHAR(${order.fechaCreacion}, 'YYYY-MM')`) // Group by year and month
            .orderBy(asc(sql`TO_CHAR(${order.fechaCreacion}, 'YYYY-MM')`)),

          db
            .select({
              cantidades: orderDetail.quantity,
              producto: product.name,
              clients: {
                id_client: clients.idClient,
                userName: clients.userName,
                nameStore: clients.nameStore,
                id_iva: clients.idIva,
                cuit: clients.cuit,
                province: clients.province,
                city: clients.city,
                phone: clients.phone,
                adress: clients.adress,
                adress_shipping: clients.adressShipping,
                email: clients.email,
                expresso: clients.expresso,
                fechaIngreso: clients.fechaIngreso,
              },
              fechaOrden: order.fechaCreacion,
              ordenId: order.idOrder,
              comentario: order.notesObservations,
              price: product.price,
              stateOrder: stateOrder,
              subtotal: order.subtotal,
              iva: order.iva,
              total: order.total,
            })
            .from(order)
            .leftJoin(orderDetail, eq(orderDetail.orderId, order.idOrder))
            .leftJoin(product, eq(product.id, orderDetail.productId))
            .leftJoin(clients, eq(clients.idClient, order.idClient))
            .leftJoin(stateOrder, eq(stateOrder.id, order.idStateOrder))
            .where(and(...whereParams))
            .orderBy(asc(sql`TO_CHAR(${order.fechaCreacion}, 'YYYY-MM')`)),
        ]);

        return {
          resumen: resumenVentas,
          detalle: detalleVentas,
        };
      } catch (error) {
        console.log(error);
        throw error;
      }
    },

    getConfigurationState: async (_parent: any, args: any) => {
      try {
        const estadosConfiguracion: configurationSelect[] = await db
          .select({
            id_configuration: configuration.id_configuration,
            tipoConfig: configuration.tipoConfig,
            state: configuration.state,
          })
          .from(configuration);

        return estadosConfiguracion;
      } catch (error) {
        throw error;
      }
    },
    getConfigurationSingle: async (_parent: any, args: any) => {
      try {
        const estadosConfiguracion = await db
          .select({ state: configuration.state })
          .from(configuration)
          .where(eq(configuration.tipoConfig, args.tipoConfiguration));

        return estadosConfiguracion[0].state;
      } catch (error) {
        throw error;
      }
    },
  },
  Mutation: {
    // login para los clientes usuarios del ecommerce
    loginClient: async (_parent: any, context: any) => {
      try {
        const { userName, password } = context;

        // 1. Buscar usuario por nombre
        const usuarios = await db
          .select({
            idWholerSaler: userWholeSaler.idWholerSaler,
            userName: userWholeSaler.userName,
            password: userWholeSaler.password,
            idStateUser: userWholeSaler.idStateUser,
            estado: stateUsers.state,
            idClient: userWholeSaler.idClient,
          })
          .from(userWholeSaler)
          .leftJoin(
            stateUsers,
            eq(userWholeSaler.idStateUser, stateUsers.id_state_users),
          )

          .where(eq(userWholeSaler.userName, userName))
          .limit(1);

        if (usuarios.length === 0) {
          return {
            userId: 0,
            userName: "",
            salerName: "",
            password: "",
            id_client: 0,
            id_state_user: 0,
            profile: "",
            token: "",
            tokenExpiration: "",
            typeResult: 1,
            mensaje: "Usuario no registrado",
          };
        }

        const usuario = usuarios[0];
        // 2. Verificar vínculo con cliente y que esté aprobado
        const vinculo = await db
          .select()
          .from(clientUserLink)
          .where(
            and(
              eq(clientUserLink.idUser, usuario.idWholerSaler),
              eq(clientUserLink.status, "Approved"),
            ),
          )
          .limit(1);

        if (vinculo.length === 0) {
          return {
            userId: 0,
            userName: "",
            salerName: "",
            password: "",
            id_state_user: 0,
            id_client: null,
            profile: "",
            token: "",
            tokenExpiration: "",
            typeResult: 3,
            mensaje:
              "No estás vinculado a ninguna empresa (o falta aprobación)",
          };
        }

        // 3. Validar estado del usuario
        if (usuario.estado === "PENDIENTE") {
          return {
            userId: 0,
            userName: "",
            salerName: "",
            password: "",
            id_state_user: 0,
            profile: "",
            id_client: 0,
            token: "",
            tokenExpiration: "",
            typeResult: 2,
            mensaje: "Tu cuenta está pendiente de aprobación.",
          };
        }

        if (usuario.estado === "BLOQUEADO") {
          return {
            userId: 0,
            userName: "",
            salerName: "",
            password: "",
            id_state_user: 0,
            id_client: 0,
            profile: "",
            token: "",
            tokenExpiration: "",
            typeResult: 4,
            mensaje: "Tu cuenta ha sido bloqueada. Contactá al administrador.",
          };
        }

        // 4. Validar contraseña
        const passwordOk = await bcrypt.compare(password, usuario.password);

        if (!passwordOk) {
          return {
            userId: 0,
            userName: "",
            salerName: "",
            password: "",
            id_state_user: 0,
            id_client: 0,
            profile: "",
            token: "",
            tokenExpiration: "",
            typeResult: 5,
            mensaje: "contraseña incorrecta",
          };
        }

        const idClient = vinculo[0].idClient;

        // 5. Generar token
        const token = jwt.sign(
          {
            userId: usuario.idWholerSaler,
            userName: usuario.userName,
            idClient,
          },
          process.env.JWT_SECRET || "secreto",
          { expiresIn: "12h" },
        );

        return {
          userId: usuario.idWholerSaler,
          userName: usuario.userName,
          salerName: usuario.userName,
          password: usuario.password,
          id_state_user: 0,
          id_client: usuario.idClient,
          profile: "",
          token: "",
          tokenExpiration: "",
          typeResult: 1,
          mensaje: "Login exitoso",
        };
      } catch (error) {
        console.error("Error en loginClient:", error);
        return {
          userId: 0,
          error: "error_login",
          mensaje: "Ocurrió un error al intentar ingresar",
          token: "",
          tokenExpiration: 0,
          typeResult: 3,
        };
      }
    },

    loginUser: async (_parent: any, context: any) => {
      try {
        const usuario: any = await db
          .select({
            id: user.idUser,
            password: user.password,
            userName: user.userName,
            salerName: user.salerName,
            //       state_user: stateUsers,
            profile: profile,
          })
          .from(user)
          .leftJoin(profile, eq(user.idProfile, profile.idProfile))
          //  .leftJoin(stateUsers, eq(user.idStateUser, stateUsers.id_state_users))
          .where(eq(user.userName, context.name));

        if (!usuario) {
          return {
            userId: 0,
            password: "",
            userName: "",
            salerName: "",
            id_state_user: 0,
            profile: "",
            token: "",
            tokenExpiration: 0,
            typeResult: MENSAJE_LOGIN_USER_ERROR,
            mensaje: "usuario inexistente",
          };
        }

        const isEqual = bcrypt.compareSync(
          String(context.password),
          usuario[0].password,
        );

        if (!isEqual) {
          return {
            userId: 0,
            userName: "",
            salerName: "",
            id_state_user: 0,
            profile: "",
            password: "",
            token: "",
            tokenExpiration: 0,
            typeResult: MENSAJE_LOGIN_PASSWORD_ERROR,
            mensaje: "contraseña incorrecta",
          };
        }
        const token = jwt.sign(
          {
            userId: usuario[0].id,
            password: context.password,
            username: usuario[0].userName,
          },
          "secreto",
          { expiresIn: "12h" },
        );

        return {
          userId: usuario[0].id,
          password: usuario[0].password,
          userName: usuario[0].userName,
          salerName: usuario[0].salerName,
          id_state_user: usuario[0].id_state_user,
          profile: usuario[0].profile?.profileType,
          token: token,
          tokenExpiration: 1,
          typeResult: MENSAJE_LOGGIN_SUCCESS,
          mensaje: "ingreso exitoso",
        };
      } catch (error) {
        return {
          userId: 0,
          token: "",
          password: "",
          salerName: "",
          userName: "",
          id_state_user: 0,
          profile: "",
          tokenExpiration: 0,
          typeResult: MENSAJE_LOGIN_USER_ERROR,
          mensaje: "no se pudo conectar " + error,
        };
      }
    },

    insertItemOrder: async (_parent: any, args: any) => {
      try {
        if (args.OrderDetailInserInput.order_id !== null) {
          const existeItem: OrderDetailSelect[] = await db
            .select()
            .from(orderDetail)
            .where(
              and(
                eq(orderDetail.orderId, args.OrderDetailInserInput.order_id),
                eq(
                  orderDetail.productId,
                  args.OrderDetailInserInput.product_id,
                ),
              ),
            );

          // si es mayor a  cero es porque lo encontro.
          if (existeItem[0]?.idDetaillOrder) {
            const salida: OrderDetailInsert[] = await db
              .update(orderDetail)
              .set({
                quantity:
                  existeItem[0].quantity + args.OrderDetailInserInput.quantity,
              })
              .where(
                eq(orderDetail.idDetaillOrder, existeItem[0].idDetaillOrder),
              )
              .returning();

            // actualizamos la orden.
            if (salida) {
              const ordenActual: OrderSelect[] = await db
                .select()
                .from(order)
                .where(eq(order.idOrder, args.OrderDetailInserInput.order_id));
              const clienteActual: ClientSelect[] = await db
                .select()
                .from(clients)
                .where(eq(clients.idClient, ordenActual[0]?.idClient));

              let ivaParcial = 0;
              let totalParcial = 0;
              let subTotalParcial = 0;
              if (ordenActual) {
                if (ordenActual[0]?.discount !== "") {
                  if (clienteActual) {
                    ivaParcial =
                      ordenActual[0]?.iva +
                      Number(
                        args.OrderDetailInserInput.quantity *
                          existeItem[0].priceDetail,
                      ) *
                        (clienteActual[0]?.idIva * 0.21);
                  }

                  subTotalParcial =
                    ordenActual[0]?.subtotal +
                    Number(
                      Number(
                        args.OrderDetailInserInput.quantity *
                          existeItem[0].priceDetail,
                      ) * Number(parseInt(ordenActual[0]?.discount) / 100),
                    );
                  totalParcial = subTotalParcial + ivaParcial;
                } else {
                  if (clienteActual) {
                    ivaParcial =
                      ordenActual[0]?.iva +
                      Number(
                        args.OrderDetailInserInput.quantity *
                          existeItem[0].priceDetail,
                      ) *
                        (clienteActual[0]?.idIva * 0.21);
                  }

                  subTotalParcial =
                    ordenActual[0]?.subtotal +
                    args.OrderDetailInserInput.quantity *
                      existeItem[0].priceDetail;
                  totalParcial = subTotalParcial + ivaParcial;
                }

                if (
                  !isNaN(subTotalParcial) &&
                  !isNaN(ivaParcial) &&
                  !isNaN(totalParcial)
                ) {
                  const salida2: OrderInsert[] = await db
                    .update(order)
                    .set({
                      cotizador: args.user,
                      subtotal: Number(subTotalParcial),
                      iva: Number(ivaParcial),
                      total: Number(totalParcial),
                    })
                    .where(
                      eq(order.idOrder, args.OrderDetailInserInput.order_id),
                    )
                    .returning();

                  if (salida2) {
                    try {
                      const salida4: logItemsOrderInsert[] = await db
                        .insert(logItemsOrders)
                        .values({
                          //       idLogItemsOrders: logItemsOrders.idLogItemsOrders.default,
                          userName: args.user,
                          typeAction: 2,
                          idOrder: args.OrderDetailInserInput.order_id,
                          productId: args.OrderDetailInserInput.product_id,
                          name: args.OrderDetailInserInput.name,
                          price: args.OrderDetailInserInput.price,
                          quantity: args.OrderDetailInserInput.quantity,
                          actualState: args.OrderDetailInserInput.actualState,
                        })
                        .returning();

                      return {
                        id_detalle: existeItem[0]?.idDetaillOrder,
                        codeResponse: 1,
                        codeError: 0,
                        message: "Item agregado",
                      };
                    } catch (e) {
                      console.log(
                        "sale de isertar pero no sabe que responder   ",
                        e,
                      );
                      return {
                        id_detalle: 0,
                        codeResponse: 2,
                        codeError: 2,
                        message: "fallo al insertar logitems" + e,
                      };
                    }
                  }
                } else {
                  return {
                    id_detalle: 0,
                    codeResponse: 2,
                    codeError: 2,
                    message: "fallo al insertar orden",
                  };
                }
              } else {
                return {
                  id_detalle: 0,
                  codeResponse: 2,
                  codeError: 2,
                  message: "fallo al insertar orden",
                };
              }
            }
            return {
              id_detalle: salida[0].idDetaillOrder,
              codeResponse: 1,
              codeError: 0,
              message: "Item agregado",
            };
          } else {
            // insertamos un item nuevo inexistente
            const insertoNuevo: OrderDetailInsert[] = await db
              .insert(orderDetail)
              .values({
                //  idDetaillOrder: orderDetail.idDetaillOrder.default,
                orderId: parseInt(args.OrderDetailInserInput.order_id),
                productId: args.OrderDetailInserInput.product_id,
                name: args.OrderDetailInserInput.name,
                priceDetail: args.OrderDetailInserInput.price,
                quantity: args.OrderDetailInserInput.quantity,
              })
              .returning();
            // actualizar totales.

            if (insertoNuevo[0]?.idDetaillOrder) {
              // actualizamos la orden.
              const ordenActual: OrderSelect[] = await db
                .select()
                .from(order)
                .where(eq(order.idOrder, args.OrderDetailInserInput.order_id));
              const clienteActual: ClientSelect[] = await db
                .select()
                .from(clients)
                .where(eq(clients.idClient, ordenActual[0]?.idClient));

              let ivaParcial = 0;
              let totalParcial = 0;
              let subTotalParcial = 0;
              if (ordenActual) {
                if (ordenActual[0]?.discount !== "") {
                  if (clienteActual) {
                    ivaParcial =
                      ordenActual[0]?.iva +
                      Number(
                        args.OrderDetailInserInput.quantity *
                          insertoNuevo[0].priceDetail,
                      ) *
                        (clienteActual[0]?.idIva * 0.21);
                  }

                  subTotalParcial =
                    ordenActual[0]?.subtotal +
                    Number(
                      Number(
                        args.OrderDetailInserInput.quantity *
                          insertoNuevo[0].priceDetail,
                      ) * Number(parseInt(ordenActual[0]?.discount) / 100),
                    );
                  totalParcial = subTotalParcial + ivaParcial;
                } else {
                  if (clienteActual) {
                    ivaParcial =
                      ordenActual[0]?.iva +
                      Number(
                        Number(args.OrderDetailInserInput.quantity) *
                          Number(insertoNuevo[0].priceDetail),
                      ) *
                        (clienteActual[0]?.idIva * 0.21);
                  }

                  subTotalParcial =
                    ordenActual[0]?.subtotal +
                    Number(
                      Number(args.OrderDetailInserInput.quantity) *
                        Number(insertoNuevo[0].priceDetail),
                    );
                  totalParcial = subTotalParcial + ivaParcial;
                }
              }

              const salida2: OrderInsert[] = await db
                .update(order)
                .set({
                  cotizador: args.user,
                  subtotal: Number(subTotalParcial),
                  iva: Number(ivaParcial),
                  total: Number(totalParcial),
                })
                .where(eq(order.idOrder, args.OrderDetailInserInput.order_id))
                .returning();

              if (salida2) {
                await db
                  .insert(logItemsOrders)
                  .values({
                    //           idLogItemsOrders: logItemsOrders.idLogItemsOrders.default,
                    userName: args.user,
                    typeAction: 2,
                    idOrder: args.OrderDetailInserInput.order_id,
                    productId: args.OrderDetailInserInput.product_id,
                    name: args.OrderDetailInserInput.name,
                    price: args.OrderDetailInserInput.price,
                    quantity: args.OrderDetailInserInput.quantity,
                    actualState: args.OrderDetailInserInput.actualState,
                  })
                  .returning();

                return {
                  id_detalle: insertoNuevo[0]?.idDetaillOrder,
                  codeResponse: 1,
                  codeError: 0,
                  message: "Item agregado",
                };
              }
            } else {
              return {
                id_detalle: 0,
                codeResponse: 2,
                codeError: 2,
                message: "fallo al insertar orden",
              };
            }
          }

          // insertar en la tabla orden el precio actualizado.
        } else {
          return {
            id_detalle: 0,
            codeResponse: 2,
            codeError: 2,
            message: "falta la orden para insertar el item ",
          };
        }
      } catch (e) {
        console.log("erroir catchteado ", e);
        return {
          id_detalle: 0,
          codeResponse: 2,
          codeError: 2,
          message: "fallo general ",
        };
      }
    },
    borrarItemOrder: async (_parent: any, args: any) => {
      if (args.ordenId !== null) {
        // primero buscamos la cantidad vieja que tenia el registro.

        let detalleBorrado: OrderDetailSelect[] = await db
          .select()
          .from(orderDetail)
          .where(eq(orderDetail.idDetaillOrder, Number(args.id_Detaill)));

        let cantidadVieja = Number(detalleBorrado[0]?.quantity);
        // luego actualizamos el registro con la cantidad nueva.
        const resultado: OrderDetailInsert[] = await db
          .delete(orderDetail)
          .where(eq(orderDetail.idDetaillOrder, Number(args.id_Detaill)))
          .returning();

        if (resultado) {
          const ordenActual: OrderSelect[] = await db
            .select()
            .from(order)
            .where(eq(order.idOrder, args.order_id));
          const clienteActual: ClientSelect[] = await db
            .select()
            .from(clients)
            .where(eq(clients.idClient, ordenActual[0]?.idClient));

          let ivaParcial = 0;
          let totalParcial = 0;
          let subTotalParcial = 0;
          if (ordenActual) {
            if (ordenActual[0]?.discount !== "") {
              if (clienteActual) {
                ivaParcial = Number(
                  Number(ordenActual[0]?.iva) -
                    Number(
                      cantidadVieja * Number(detalleBorrado[0]?.priceDetail),
                    ) *
                      (Number(clienteActual[0]?.idIva) * 0.21),
                );
              }
              subTotalParcial =
                Number(ordenActual[0]?.subtotal) -
                Number(
                  Number(
                    cantidadVieja * Number(detalleBorrado[0]?.priceDetail),
                  ) * Number(parseInt(ordenActual[0]?.discount) / 100),
                );
              totalParcial = subTotalParcial + ivaParcial;
            } else {
              if (clienteActual) {
                ivaParcial =
                  ordenActual[0]?.iva -
                  Number(cantidadVieja * detalleBorrado[0]?.priceDetail) *
                    (clienteActual[0]?.idIva * 0.21);
              }
              subTotalParcial =
                ordenActual[0]?.subtotal -
                Number(cantidadVieja * detalleBorrado[0]?.priceDetail);
              totalParcial = subTotalParcial + ivaParcial;
            }

            if (
              !isNaN(subTotalParcial) &&
              !isNaN(ivaParcial) &&
              !isNaN(totalParcial)
            ) {
              const salida: OrderInsert[] = await db
                .update(order)
                .set({
                  cotizador: args.user,
                  subtotal: subTotalParcial,
                  iva: ivaParcial,
                  total: totalParcial,
                })
                .where(eq(order.idOrder, args.order_id))
                .returning();

              // tengo que insertar en la tabla logs que se registro un cambio en la orden
              if (salida !== null) {
                await db.insert(logItemsOrders).values({
                  userName: args.user,
                  typeAction: 4,
                  idOrder: args.order_id,
                  productId: detalleBorrado[0]?.productId,
                  name: detalleBorrado[0]?.name,
                  price: detalleBorrado[0]?.priceDetail,
                  quantity: detalleBorrado[0]?.quantity,
                  actualState: args.actualState,
                });
              }
              return {
                id_detalle: salida[0]?.idOrder,
                codeResponse: 1,
                codeError: 0,
                mensaje: "Item eliminado",
              };
            } else {
              return {
                id_detalle: 0,
                codeResponse: 2,
                codeError: 2,
                mensaje: "fallo al borrar item",
              };
            }
          } else {
            return {
              id_detalle: 0,
              codeResponse: 2,
              codeError: 2,
              mensaje: "fallo al borrar item",
            };
          }
        } else {
          return {
            id_detalle: 0,
            codeResponse: 2,
            codeError: 2,
            mensaje: "fallo al borrar item",
          };
        }

        // insertar en la tabla orden el precio actualizado.
      }
      return {
        id_detalle: 0,
        codeResponse: 2,
        codeError: 2,
        mensaje: "falta la orden para insertar el item ",
      };
    },

    updateItemOrderByCant: async (_parent: any, args: any) => {
      if (args.ordenId !== null) {
        // primero buscamos la cantidad vieja que tenia el registro.
        let detalleActual: OrderDetailSelect[] = await db
          .select()
          .from(orderDetail)
          .where(
            eq(
              orderDetail.idDetaillOrder,
              Number(args.DetaillUpdateOrder.id_detaill_order),
            ),
          );

        let cantidadVieja = Number(detalleActual[0]?.quantity);
        // luego actualizamos el registro con la cantidad nueva.
        let resultado: OrderDetailInsert[] = await db
          .update(orderDetail)
          .set({ quantity: Number(args.cantidad) })
          .where(
            eq(
              orderDetail.idDetaillOrder,
              Number(args.DetaillUpdateOrder.id_detaill_order),
            ),
          )
          .returning();

        if (resultado) {
          const ordenActual = await db
            .select()
            .from(order)
            .where(eq(order.idOrder, args.ordenId));

          const clienteActual = await db
            .select()
            .from(clients)
            .where(eq(clients.idClient, ordenActual[0]?.idClient));

          let ivaParcial = 0;
          let totalParcial = 0;
          let subTotalParcial = 0;
          if (ordenActual) {
            if (ordenActual[0]?.discount !== "") {
              if (clienteActual) {
                ivaParcial =
                  ordenActual[0]?.iva -
                  Number(cantidadVieja * args.DetaillUpdateOrder.price) *
                    (clienteActual[0]?.idIva * 0.21) +
                  Number(args.cantidad * args.DetaillUpdateOrder.price) *
                    (clienteActual[0]?.idIva * 0.21);
              }
              subTotalParcial =
                ordenActual[0]?.subtotal -
                Number(
                  Number(cantidadVieja * args.DetaillUpdateOrder.price) *
                    Number(parseInt(ordenActual[0]?.discount)),
                ) +
                Number(
                  Number(args.cantidad * args.DetaillUpdateOrder.price) *
                    Number(parseInt(ordenActual[0]?.discount)),
                );
              totalParcial = subTotalParcial + ivaParcial;
            } else {
              if (clienteActual) {
                ivaParcial =
                  ordenActual[0]?.iva -
                  Number(cantidadVieja * args.DetaillUpdateOrder.price) *
                    (clienteActual[0]?.idIva * 0.21) +
                  Number(args.cantidad * args.DetaillUpdateOrder.price) *
                    (clienteActual[0]?.idIva * 0.21);
              }
              subTotalParcial =
                ordenActual[0]?.subtotal -
                Number(cantidadVieja * args.DetaillUpdateOrder.price) +
                Number(args.cantidad * args.DetaillUpdateOrder.price);
              totalParcial = subTotalParcial + ivaParcial;
            }
          }

          if (
            !isNaN(subTotalParcial) &&
            !isNaN(ivaParcial) &&
            !isNaN(totalParcial)
          ) {
            const salida: OrderInsert[] = await db
              .update(order)
              .set({
                cotizador: args.user,
                subtotal: subTotalParcial,
                iva: ivaParcial,
                total: totalParcial,
              })
              .where(eq(order.idOrder, args.ordenId))
              .returning();
            // tengo que insertar en la tabla logs que se registro un cambio en la orden
            if (salida) {
              await db
                .insert(logItemsOrders)
                .values({
                  userName: args.user,
                  typeAction: 2,
                  idOrder: args.ordenId,
                  productId: parseInt(args.DetaillUpdateOrder.id),
                  name: args.DetaillUpdateOrder.name,
                  price: args.DetaillUpdateOrder.price,
                  quantity: 1,
                  actualState: args.estadoActual,
                })
                .returning();
            }
            return {
              id_detalle: salida[0]?.idOrder,
              codeResponse: 1,
              codeError: 0,
              mensaje: "Item agregado",
            };
          } else {
            return {
              id_detalle: 0,
              codeResponse: 2,
              codeError: 2,
              mensaje: "fallo al insertar orden",
            };
          }
        } else {
          return {
            id_detalle: 0,
            codeResponse: 2,
            codeError: 2,
            mensaje: "fallo al insertar orden",
          };
        }

        // insertar en la tabla orden el precio actualizado.
      } else {
        return {
          id_detalle: 0,
          codeResponse: 2,
          codeError: 2,
          mensaje: "falta la orden para insertar el item ",
        };
      }
    },
    updateItemOrderX1: async (_parent: any, args: any) => {
      if (args.ordenId !== null) {
        if (args.action === "add") {
          try {
            const resultado: OrderDetailInsert[] = await db
              .update(orderDetail)
              .set({
                quantity: sql`${orderDetail.quantity} + 1`,
              })
              .where(
                eq(
                  orderDetail.idDetaillOrder,
                  parseInt(args.DetaillUpdateOrder.id_detaill_order),
                ),
              )
              .returning();

            if (resultado) {
              const ordenActual: OrderSelect[] = await db
                .select()
                .from(order)
                .where(eq(order.idOrder, args.ordenId));
              const clienteActual: ClientSelect[] = await db
                .select()
                .from(clients)
                .where(eq(clients.idClient, ordenActual[0]?.idClient));

              let ivaParcial = 0;
              let totalParcial = 0;
              let subTotalParcial = 0;

              if (ordenActual) {
                if (ordenActual[0]?.discount !== "") {
                  if (clienteActual) {
                    ivaParcial = Number(
                      ordenActual[0]?.iva +
                        Number(
                          Number(args.DetaillUpdateOrder.price) *
                            (clienteActual[0]?.idIva * 0.21),
                        ),
                    );
                  }

                  subTotalParcial =
                    ordenActual[0]?.subtotal +
                    Number(
                      Number(args.DetaillUpdateOrder.price) *
                        Number(parseInt(ordenActual[0]?.discount) / 100),
                    );
                  totalParcial = subTotalParcial + ivaParcial;
                } else {
                  if (clienteActual) {
                    ivaParcial = Number(
                      ordenActual[0]?.iva +
                        Number(
                          Number(args.DetaillUpdateOrder.price) *
                            (clienteActual[0]?.idIva * 0.21),
                        ),
                    );
                  }
                  subTotalParcial =
                    Number(ordenActual[0]?.subtotal) +
                    Number(args.DetaillUpdateOrder.price);
                  totalParcial = Number(subTotalParcial + ivaParcial);
                }
              }
              if (
                !isNaN(subTotalParcial) &&
                !isNaN(ivaParcial) &&
                !isNaN(totalParcial)
              ) {
                const salida: OrderInsert[] = await db
                  .update(order)
                  .set({
                    cotizador: args.user,
                    subtotal: subTotalParcial,
                    iva: ivaParcial,
                    total: totalParcial,
                  })
                  .where(eq(order.idOrder, args.ordenId))
                  .returning();

                // tengo que insertar en la tabla logs que se registro un cambio en la orden
                if (salida) {
                  const resultadoLog: logItemsOrderInsert[] = await db
                    .insert(logItemsOrders)
                    .values({
                      //            idLogItemsOrders: logItemsOrders.idLogItemsOrders.default,
                      userName: args.user,
                      typeAction: 2,
                      idOrder: args.ordenId,
                      productId: parseInt(args.DetaillUpdateOrder.id),
                      name: args.DetaillUpdateOrder.name,
                      price: args.DetaillUpdateOrder.price,
                      quantity: 1,
                      actualState: args.estadoActual,
                    })
                    .returning();
                }
                return {
                  id_detalle: salida[0]?.idOrder,
                  codeResponse: 1,
                  codeError: 0,
                  mensaje: "Item agregado",
                };
              } else {
                return {
                  id_detalle: 0,
                  codeResponse: 2,
                  codeError: 2,
                  mensaje: "fallo la accion datos incorrectos",
                };
              }
            } else {
              return {
                id_detalle: 0,
                codeResponse: 2,
                codeError: 2,
                mensaje: "fallo al insertar orden",
              };
            }
          } catch (error) {
            console.log("fallo updateItemOrderX1 ", error);
            return {
              id_detalle: 0,
              codeResponse: 2,
              codeError: 2,
              mensaje: "fallo al insertar orden",
            };
          }
        }
        if (args.action === "delete") {
          // chequeo q no sea un solo item porque si es uno solo tengo q borrar el registro
          const detalleActual: OrderDetailSelect[] = await db
            .select()
            .from(orderDetail)
            .where(
              eq(
                orderDetail.idDetaillOrder,
                Number(args.DetaillUpdateOrder.id_detaill_order),
              ),
            );

          let resultado: OrderDetailInsert[];

          if (detalleActual[0]?.quantity === 1) {
            resultado = await db
              .delete(orderDetail)
              .where(
                eq(
                  orderDetail.idDetaillOrder,
                  Number(args.DetaillUpdateOrder.id_detaill_order),
                ),
              )
              .returning();
          } else {
            resultado = await db
              .update(orderDetail)
              .set({
                quantity: sql`${orderDetail.quantity} - 1`,
              })
              .where(
                eq(
                  orderDetail.idDetaillOrder,
                  parseInt(args.DetaillUpdateOrder.id_detaill_order),
                ),
              )
              .returning();
          }

          if (resultado) {
            const ordenActual: OrderSelect[] = await db
              .select()
              .from(order)
              .where(eq(order.idOrder, args.ordenId));
            const clienteActual: ClientSelect[] = await db
              .select()
              .from(clients)
              .where(eq(clients.idClient, ordenActual[0]?.idClient));

            let ivaParcial = 0;
            let totalParcial = 0;
            let subTotalParcial = 0;
            if (ordenActual) {
              if (ordenActual[0]?.discount !== "") {
                if (clienteActual) {
                  ivaParcial =
                    ordenActual[0]?.iva -
                    Number(1 * args.DetaillUpdateOrder.price) *
                      ((clienteActual[0]?.idIva * 0.21) / 100);
                } else {
                  ivaParcial =
                    ordenActual[0]?.iva -
                    Number(1 * args.DetaillUpdateOrder.price) * (1.21 / 100);
                }

                subTotalParcial =
                  ordenActual[0]?.subtotal -
                  Number(
                    Number(1 * args.DetaillUpdateOrder.price) *
                      Number(parseInt(ordenActual[0]?.discount) / 100),
                  );
                totalParcial = subTotalParcial + ivaParcial;
              } else {
                if (clienteActual) {
                  ivaParcial =
                    ordenActual[0]?.iva -
                    Number(1 * args.DetaillUpdateOrder.price) *
                      ((clienteActual[0]?.idIva * 0.21) / 100);
                } else {
                  ivaParcial =
                    ordenActual[0]?.iva -
                    Number(1 * args.DetaillUpdateOrder.price) * (1.21 / 100);
                }

                subTotalParcial =
                  ordenActual[0]?.subtotal - 1 * args.DetaillUpdateOrder.price;
                totalParcial = subTotalParcial + ivaParcial;
              }

              if (
                !isNaN(subTotalParcial) &&
                !isNaN(ivaParcial) &&
                !isNaN(totalParcial)
              ) {
                const salida: OrderSelect[] = await db
                  .update(order)
                  .set({
                    cotizador: args.user,
                    subtotal: subTotalParcial,
                    iva: ivaParcial,
                    total: totalParcial,
                  })
                  .where(eq(order.idOrder, args.ordenId))
                  .returning();

                if (salida) {
                  await db
                    .insert(logItemsOrders)
                    .values({
                      //           idLogItemsOrders: logItemsOrders.idLogItemsOrders.default,
                      userName: args.user,
                      typeAction: 4,
                      idOrder: args.ordenId,
                      productId: parseInt(args.DetaillUpdateOrder.id),
                      name: args.DetaillUpdateOrder.name,
                      price: args.DetaillUpdateOrder.price,
                      quantity: 1,
                      actualState: args.estadoActual,
                    })
                    .returning();
                }
                return {
                  id_detalle: salida[0]?.idOrder,
                  codeResponse: 1,
                  codeError: 0,
                  mensaje: "Item agregado",
                };
              } else {
                return {
                  id_detalle: 0,
                  codeResponse: 2,
                  codeError: 2,
                  mensaje: "fallo al borrar",
                };
              }
            }
          } else {
            return {
              id_detalle: 0,
              codeResponse: 2,
              codeError: 2,
              mensaje: "fallo al borrar",
            };
          }
        }

        // insertar en la tabla orden el precio actualizado.
      } else {
        return {
          id_detalle: 0,
          codeResponse: 2,
          codeError: 2,
          mensaje: "falta la orden para insertar el item ",
        };
      }
    },
    createOrderBarCode: async (_parent: any, args: any) => {
      if (!args) {
        return {
          id_order_codeBar: 0,
          codeResponse: 2,
          codeError: 2,
          message: "informacion incompleta faltan datos",
        };
      }
      try {
        const orderCreated: OrderCodeBarInsert[] = await db
          .insert(orderCodeBar)
          .values({
            //     idOrderCodeBar: orderCodeBar.idOrderCodeBar.default,
            userName: args.user,
            idState: 1,
            fecha: new Date(),
          })
          .returning();

        let arrayItems: any = [];

        if (orderCreated[0]?.idOrderCodeBar) {
          const orderId = Number(orderCreated[0]?.idOrderCodeBar);
          args.detaillArrayBarCode.items.map((item: any) => {
            const itemsAdd = {
              idProduct: item.id, // Ajusta según tu schema
              idOrderCodeBar: orderId, // Ajusta según tu schema
              nameProduct: item.name,
              price: item.price,
              codeBar: item.code_bar,
            };
            arrayItems.push(itemsAdd);
          });

          if (arrayItems.length === 0) {
            return {
              id_order_codeBar: orderId,
              codeResponse: 2,
              codeError: 2,
              message: "No hay items para insertar",
            };
          }

          const result = await db
            .insert(detaillOrderCodeBar)
            .values(arrayItems)
            .onConflictDoNothing({
              target: detaillOrderCodeBar.idDetaillOrderCodeBar,
            })
            .returning();

          return {
            id_order_codeBar: orderId,
            codeResponse: 0,
            codeError: 0,
            message: "Orden creada exitosamente",
          };
        } else {
          console.log("error al generar la orden ");
          return {
            id_order_codeBar: 0,
            codeResponse: 3,
            codeError: 3,
            message: "error al generar la orden",
          };
        }
      } catch (e) {
        console.log("error", e);
        return {
          id_order_codeBar: 0,
          codeResponse: 2,
          codeError: 2,
          message: "error Nueva orden codigos de barra " + e,
        };
      }
    },

    aumentoPuntualOrder: async (_parent: any, args: any) => {
      try {
        // Validar inputs
        const monto = Number(args.monto);
        const idOrder = Number(args.id_order);

        if (isNaN(monto) || isNaN(idOrder)) {
          return {
            id_log_aumentos: 0,
            codeResponse: 1,
            codeError: 1,
            message: "Uno o más valores de la orden son inválidos",
          };
        }

        // Calcular el multiplicador (ej: 10% = 1.10)
        const multiplicador = 1 + monto / 100;

        const [updateDetail, updateOrder] = await Promise.all([
          // Actualizar detalles de la orden con CAST y redondeo
          db
            .update(orderDetail)
            .set({
              priceDetail: sql`ROUND(CAST(${orderDetail.priceDetail} AS NUMERIC) * ${multiplicador}, 0)`,
            })
            .where(eq(orderDetail.orderId, idOrder)),

          // Actualizar orden con CAST y redondeo
          db
            .update(order)
            .set({
              subtotal: sql`ROUND(CAST(${order.subtotal} AS NUMERIC) * ${multiplicador}, 0)`,
              iva: sql`ROUND(CAST(${order.iva} AS NUMERIC) * ${multiplicador}, 0)`,
              total: sql`ROUND(CAST(${order.total} AS NUMERIC) * ${multiplicador}, 0)`,
            })
            .where(eq(order.idOrder, idOrder)),
        ]);

        if (updateOrder) {
          const aumento: LogAumentosInsert[] = await db
            .insert(logAumentos)
            .values({
              userName: args.user,
              aumento: monto,
              descripcionAumento: `Se aumentó el ${monto}% a la orden ${idOrder}`,
            })
            .returning();

          return {
            id_log_aumentos: aumento[0].idLogAumentos,
            codeResponse: 0,
            codeError: 0,
            message: "Orden modificada exitosamente",
          };
        }

        return {
          id_log_aumentos: 0,
          codeResponse: 1,
          codeError: 1,
          message: "Falló al modificar la orden",
        };
      } catch (e) {
        console.error("Error al aumentar orden:", e);
        return {
          id_log_aumentos: 0,
          codeResponse: 2,
          codeError: 2,
          message: "Error al insertar los datos de la orden: " + e,
        };
      }
    },
    backup: async (_parent: any, args: any) => {
      const date = new Date().toISOString().replace(/:/g, "-").split(".")[0];
      const backupFile = path.join(BACKUP_DIR, `backup.sql`);

      // Command to execute pg_dump
      //const command = `pg_dump --inserts --column-inserts --username=${DB_USER} --host=${DB_HOST} --port=${DB_PORT}  ${DB_NAME} > "C:\\\\Users\\\\matu\\\\Desktop\\\\expo agosto 2024\\\\backup.sql --sslmode=require" `
      const command = `pg_dump --inserts --column-inserts --username=${DB_USER} --host=${DB_HOST} --port=${DB_PORT} ${DB_NAME} >  "${backupFile}"   `;
      // Execute the command
      return new Promise((resolve) => {
        exec(command, (error: any, stdout: any, stderr: any) => {
          if (error) {
            console.log(`Error creating backup: ${error}`);
            return resolve({ success: false, message: "Backup failed" });
          }
          if (stderr) {
            console.log(`Backup stderr: ${stderr}`);
            return resolve({ success: false, message: "Backup failed" });
          }
          console.log(`Backup created: ${backupFile}`);
          return resolve({
            success: true,
            message: "Backup created",
          });
        });
      });
    },
    cambioPrecios: async (_parent: any, args: any) => {
      try {
        // Revisamos que tipo de accion es, si es aumento o descuento
        if (args.inputArrayCambioPrecios.tipoAccion === "AUMENTAR") {
          let mensajeAcciones;
          // chequeo que este tildado la opcion para aumentar productos:
          if (args.inputArrayCambioPrecios.articulos) {
            if (args.inputArrayCambioPrecios.arrayCategorias?.length < 1) {
              //significa q son todas las categorias.

              const porcentaje =
                Number(100 + Number(args.inputArrayCambioPrecios.monto)) / 100;

              const aumento: ProductInsert[] = await db
                .update(product)
                .set({
                  price: sql`${product.price} * (${porcentaje}))`,
                })
                .returning();

              if (aumento) {
                mensajeAcciones = " a todas las categorias ";
              }
            } else {
              //venimos con algunas categorias seleccionadas y hay que filtrar el aumento solo a algunas categorias.

              const arrayCateQuery: any = [];
              let arrayCatelog = "";
              args.inputArrayCambioPrecios.arrayCategorias.map((item: any) => {
                if (arrayCatelog === "") {
                  arrayCatelog = item.categoria;
                } else {
                  arrayCatelog = arrayCatelog + "," + item.categoria;
                }
                arrayCateQuery.push(item.id);
              });
              const numero =
                Number(100 + Number(args.inputArrayCambioPrecios.monto)) / 100;

              const aumento: ProductInsert[] = await db
                .update(product)
                .set({
                  price: sql`${product.price} * (${numero}))`,
                })
                .where(inArray(product.idCategory, arrayCateQuery))
                .returning();

              if (aumento) {
                mensajeAcciones = arrayCatelog;
              }
            }
          }

          if (args.inputArrayCambioPrecios.bandejas) {
            // revisamos si tiene alguna bandeja que actualizarse.
            if (args.inputArrayCambioPrecios.arrayEstados) {
              // hacemos las tareas para ejecutar el aumento en las bandejas que dice que traen.
              const numero =
                Number(100 + Number(args.inputArrayCambioPrecios.monto)) / 100;

              let arrayBandejaQuery: any = [];
              let arrayBandejaLog: string = "";

              args.inputArrayCambioPrecios.arrayEstados.map((item: any) => {
                if (arrayBandejaLog === "") {
                  arrayBandejaLog = item.bandeja;
                } else {
                  arrayBandejaLog = arrayBandejaLog + "," + item.bandeja;
                }

                arrayBandejaQuery.push(item.id);
              });

              // reviso que ordenes cumplen con la condicion de los estados q me pasan
              const orders: OrderSelect[] = await db
                .select()
                .from(order)
                .where(inArray(order.idStateOrder, arrayBandejaQuery));

              const orderQuery: any = [];
              orders.map((item: any) => {
                orderQuery.push(item.id_order);
              });

              const subQuery = db
                .$with("subQuery")
                .as(
                  db
                    .select()
                    .from(order)
                    .where(inArray(order.idStateOrder, arrayBandejaQuery)),
                );

              const [detalles, ordersUpdated] = await Promise.all([
                db
                  .with(subQuery)
                  .update(orderDetail)
                  .set({
                    priceDetail: Number(
                      sql`${orderDetail.priceDetail} *  ${numero} `,
                    ),
                  })

                  .where(
                    eq(orderDetail.orderId, sql`(select * from ${subQuery})`),
                  ),
                db
                  .update(order)
                  .set({
                    subtotal: Number(sql`${order.subtotal} * ${numero}  `),
                    iva: Number(sql`${order.iva} * ${numero}`),
                    total: Number(sql`${order.total} * ${numero}`),
                  })
                  .where(inArray(order.idOrder, orderQuery))
                  .returning(),
              ]);

              if (ordersUpdated) {
                mensajeAcciones =
                  mensajeAcciones +
                  args.inputArrayCambioPrecios.monto +
                  " % en las bandejas " +
                  arrayBandejaLog;
              }
            }
          }
          if (mensajeAcciones) {
            const aumento: LogAumentosInsert[] = await db
              .insert(logAumentos)
              .values({
                userName: args.user,
                aumento: args.inputArrayCambioPrecios.monto,
                descripcionAumento:
                  "Se aumento el " +
                  args.inputArrayCambioPrecios.monto +
                  " % " +
                  mensajeAcciones,
              })
              .returning();

            return {
              id_log_aumentos: aumento[0]?.idLogAumentos,
              codeResponse: 0,
              codeError: 0,
              message: "orden de aumento creada",
            };
          }
        }
        if (args.inputArrayCambioPrecios.tipoAccion === "DESCONTAR") {
          let mensajeAccionesResta = "";
          if (args.inputArrayCambioPrecios.articulos) {
            if (args.inputArrayCambioPrecios.arrayCategorias?.length < 1) {
              //significa q son todas las categorias.

              const porcentaje =
                Number(100 + Number(args.inputArrayCambioPrecios.monto)) / 100;

              const aumento: ProductInsert[] = await db
                .update(product)
                .set({
                  price: sql`${product.price} / (${porcentaje}))`,
                })
                .returning();

              if (aumento) {
                mensajeAccionesResta = " a todas las categorias ";
              }
            } else {
              //venimos con algunas categorias seleccionadas y hay que filtrar el aumento solo a algunas categorias.

              const arrayCateQuery: any = [];
              let arrayCatelog = "";
              args.inputArrayCambioPrecios.arrayCategorias.map((item: any) => {
                if (arrayCatelog === "") {
                  arrayCatelog = item.categoria;
                } else {
                  arrayCatelog = arrayCatelog + "," + item.categoria;
                }
                arrayCateQuery.push(item.id);
              });
              const numero =
                Number(100 + Number(args.inputArrayCambioPrecios.monto)) / 100;

              const aumento: ProductInsert[] = await db
                .update(product)
                .set({
                  price: sql`${product.price} / (${numero}))`,
                })
                .where(inArray(product.idCategory, arrayCateQuery))
                .returning();

              if (aumento) {
                mensajeAccionesResta = mensajeAccionesResta + arrayCatelog;
              }
            }
          }
          if (args.inputArrayCambioPrecios.bandejas) {
            // revisamos si tiene alguna bandeja que actualizarse.
            if (args.inputArrayCambioPrecios.arrayEstados) {
              // hacemos las tareas para ejecutar el aumento en las bandejas que dice que traen.
              const numero =
                Number(100 + Number(args.inputArrayCambioPrecios.monto)) / 100;
              let arrayBandejaQuery: any = [];
              let arrayBandejaLog: string = "";

              args.inputArrayCambioPrecios.arrayEstados.map((item: any) => {
                if (arrayBandejaLog === "") {
                  arrayBandejaLog = item.bandeja;
                } else {
                  arrayBandejaLog = arrayBandejaLog + "," + item.bandeja;
                }

                arrayBandejaQuery.push(item.id);
              });

              const orders: OrderInsert[] = await db
                .select()
                .from(order)
                .where(inArray(order.idStateOrder, arrayBandejaQuery));

              const orderQuery: any = [];
              orders.map((item: any) => {
                orderQuery.push(item.id_order);
              });

              const subQuery = db
                .$with("subQuery")
                .as(
                  db
                    .select()
                    .from(order)
                    .where(inArray(order.idStateOrder, arrayBandejaQuery)),
                );
              const [detalles, ordersUpdated] = await Promise.all([
                db
                  .with(subQuery)
                  .update(orderDetail)
                  .set({
                    priceDetail: Number(
                      sql`${orderDetail.priceDetail} /  ${numero} `,
                    ),
                  })
                  .where(
                    eq(orderDetail.orderId, sql`(select * from ${subQuery})`),
                  ),
                db
                  .update(order)
                  .set({
                    subtotal: Number(sql`${order.subtotal} / ${numero}  `),
                    iva: Number(sql`${order.iva} / ${numero}`),
                    total: Number(sql`${order.total} / ${numero}`),
                  })
                  .where(inArray(order.idOrder, orderQuery))
                  .returning(),
              ]);

              if (ordersUpdated) {
                mensajeAccionesResta =
                  mensajeAccionesResta +
                  +args.inputArrayCambioPrecios.monto +
                  " % en las bandejas  " +
                  arrayBandejaLog;
              }
            }
          }
          if (mensajeAccionesResta) {
            const aumento: LogAumentosInsert[] = await db
              .insert(logAumentos)
              .values({
                userName: args.user,
                aumento: args.inputArrayCambioPrecios.monto,
                descripcionAumento:
                  "Se desconto el " +
                  args.inputArrayCambioPrecios.monto +
                  "  % " +
                  mensajeAccionesResta,
              })
              .returning();

            return {
              id_log_aumentos: aumento[0]?.idLogAumentos,
              codeResponse: 0,
              codeError: 0,
              message: "orden de aumento creada",
            };
          }
        }
        return {
          id_log_aumentos: 0,
          codeResponse: 3,
          codeError: 3,
          message: "Falto tipo de accion ",
        };
      } catch (e) {
        console.log("error", e);
        return {
          id_log_aumentos: 0,
          codeResponse: 2,
          codeError: 2,
          message: "error al insertar los datos de la orden " + e,
        };
      }
    },
    createOrder: async (_parent: any, args: any) => {
      // me fijo si el array de las ordenes contienen items entonces inserto una orden
      if (args.OrderInput.items_Order.length > 0) {
        let cantidadProcesada = 0;
        // itero para ver si la cantidad que me dicen q trae la orden coincide con lo que llego sino pido q lo re envien.
        args.OrderInput.items_Order.map((item: any) => {
          cantidadProcesada += Number(item.quantity);
        });
        if (cantidadProcesada !== Number(args.OrderInput.countItemsSend)) {
          return {
            id_order_response: 0,
            orderCreated: {},
            codeResponse: 5,
            codeError: 5,
            message: "al servidor llegaron menos items del pedido original",
          };
        }

        let cliente: any;
        try {
          cliente = await db
            .select()
            .from(clients)
            .where(eq(clients.cuit, String(args.OrderInput.client.cuit)));

          if (!cliente) {
            let clienteNuevo = await db
              .insert(clients)
              .values(args.OrderInput.client)
              .returning();
            cliente = clienteNuevo[0];
          }
        } catch (e) {
          /*
              Aca estoy devolviendo si el cliente no estaba y no se puede insertar porque fallan los datos
               codeResponse: 1,
              codeError: 0,
              */
          return {
            id_order_response: 0,
            orderCreated: {},
            codeResponse: 4,
            codeError: 4,
            message:
              "Fallo al subir la orden el cliente no pudo ni encontrarse ni crearse",
          };
        }

        try {
          const orderCreated: any[] = await db
            .insert(order)
            .values({
              // idOrder: order.idOrder.default,
              idClient: cliente[0].idClient,
              vendedor: args.OrderInput.vendedor,
              cotizador: args.OrderInput.cotizador,
              idStateOrder: args.OrderInput.id_state_order,
              idOrigenOrder: args.OrderInput.id_origen_order,
              subtotal: Number(args.OrderInput.subtotal),
              total: Number(args.OrderInput.total),
              discount: args.OrderInput.discount,
              discountCode: args.OrderInput.discountCode,
              iva: Number(args.OrderInput.iva),
              dateLastModif: new Date(),
              fechaCreacion: new Date(),
              fechaEnvio: new Date(),
              notesObservations: args.OrderInput.notes_observations,
            })
            .returning({
              id_order: order.idOrder,
              id_client: order.idClient,
              vendedor: order.vendedor,
              id_state_order: order.idStateOrder,
              id_origen_order: order.idOrigenOrder,
              iva: order.iva,
              subtotal: order.subtotal,
              total: order.total,
              discount: order.discount,
              discountCode: order.discountCode,
              date_last_modif: order.dateLastModif,
              fechaCreacion: order.fechaCreacion,
              fechaEnvio: order.fechaEnvio,
              notes_observations: order.notesObservations,
              cotizador: order.cotizador,
            });

          if (orderCreated !== null) {
            const arrayNuevo: any = [];

            args.OrderInput.items_Order.map((item: any) => {
              const registro = {
                orderId: orderCreated[0]?.id_order,
                productId: item.product_id,
                name: item.name,
                priceDetail: item.price_detail,
                quantity: item.quantity,
              };
              arrayNuevo.push(registro);
            });
            const salida: OrderDetailInsert[] = await db
              .insert(orderDetail)
              .values(arrayNuevo)
              .returning();

            if (salida) {
              const resultadoLog = await db.insert(auditOrder).values({
                userName: args.OrderInput.vendedor,
                typeAction: 1,
                idOrder: orderCreated[0]?.id_order,
                idState: args.OrderInput.id_state_order,
                clientId: cliente[0].idClient,
              });

              if (resultadoLog) {
                /*
              Aca estoy devolviendo si salio todo bien entonces el mensajd e respuesta de 
               codeResponse: 1,
              codeError: 0,
              */

                return {
                  id_order_response: orderCreated[0]?.id_order,
                  orderCreated: orderCreated[0],
                  codeResponse: 1,
                  codeError: 0,
                  message: "Order Subida en forma correcta",
                };
              } else {
                return {
                  id_order_response: 0,
                  orderCreated: {},
                  codeResponse: 2,
                  codeError: 2,
                  message: "no puedo escribir en la tabla de log ",
                };
              }
            }
          }
        } catch (e) {
          /*
              Aca estoy devolviendo  que salio mal la respuesta y fallo al insertar items
               codeResponse: 2,
              codeError: 2,
              */
          return {
            id_order_response: 0,
            orderCreated: {},
            codeResponse: 2,
            codeError: 2,
            message: "error al insertar los items " + e,
          };
        }
      } else {
        return {
          id_order_response: 0,
          orderCreated: {},
          codeResponse: 3,
          codeError: 3,
          message: "faltan datos para insertar la orden ",
        };
      }
    },

    createOrderConsignacion: async (_parent: any, args: any) => {
      // me fijo si no traigo token

      let cantidadProcesada = 0;

      args.OrderInput.items_Order.map((item: any) => {
        cantidadProcesada += Number(item.quantity);
      });
      if (cantidadProcesada !== Number(args.OrderInput.countItemsSend)) {
        return {
          id_order_response: 0,
          orderCreated: {},
          codeResponse: 5,
          codeError: 5,
          message: "al servidor llegaron menos items del pedido original",
        };
      }

      // me fijo si el array de las ordenes contienen items entonces inserto una orden
      if (args.OrderInput.items_Order.length > 0) {
        let cliente: any;
        try {
          cliente = await db
            .select()
            .from(clients)
            .where(eq(clients.cuit, String(args.OrderInput.client.cuit)));

          if (!cliente) {
            let clienteNuevo = await db
              .insert(clients)
              .values(args.OrderInput.client)
              .returning();
            cliente = clienteNuevo[0];
          }
        } catch (e) {
          /*
              Aca estoy devolviendo si el cliente no estaba y no se puede insertar porque fallan los datos
               codeResponse: 1,
              codeError: 0,
              */
          return {
            id_order_response: 0,
            orderCreated: {},
            codeResponse: 4,
            codeError: 4,
            message:
              "Fallo al subir la orden el cliente no pudo ni encontrarse ni crearse",
          };
        }

        try {
          const orderCreated: any[] = await db
            .insert(order)
            .values({
              idClient: cliente[0].idClient,
              vendedor: args.OrderInput.vendedor,
              cotizador: args.OrderInput.cotizador,
              idStateOrder: args.OrderInput.id_state_order,
              idOrigenOrder: args.OrderInput.id_origen_order,
              subtotal: Number(args.OrderInput.subtotal),
              total: Number(args.OrderInput.total),
              discount: args.OrderInput.discount,
              discountCode: args.OrderInput.discountCode,
              iva: Number(args.OrderInput.iva),
              dateLastModif: new Date(),
              fechaCreacion: new Date(),
              fechaEnvio: new Date(),
              notesObservations: args.OrderInput.notes_observations,
            })
            .returning({
              id_order: order.idOrder,
              id_client: order.idClient,
              vendedor: order.vendedor,
              id_state_order: order.idStateOrder,
              id_origen_order: order.idOrigenOrder,
              iva: order.iva,
              subtotal: order.subtotal,
              total: order.total,
              discount: order.discount,
              discountCode: order.discountCode,
              date_last_modif: order.dateLastModif,
              fechaCreacion: order.fechaCreacion,
              fechaEnvio: order.fechaEnvio,
              notes_observations: order.notesObservations,
              cotizador: order.cotizador,
            });

          if (orderCreated !== null) {
            const arrayNuevo: any = [];

            args.OrderInput.items_Order.map((item: any) => {
              const registro = {
                orderId: orderCreated[0]?.id_order,
                productId: item.product_id,
                name: item.name,
                priceDetail: item.price_detail,
                quantity: item.quantity,
              };
              arrayNuevo.push(registro);
            });
            const salida: OrderDetailInsert[] = await db
              .insert(orderDetail)
              .values(arrayNuevo)
              .returning();

            if (salida) {
              // descontamos las unidades de los articulos implicados
              args.OrderInput.items_Order.map(async (item: any) => {
                await db
                  .update(product)
                  .set({ stock: sql`${product.stock} - ${item.quantity}` })
                  .where(eq(product.id, item.product_id));
              });

              const resultadoLog = await db.insert(auditOrder).values({
                userName: args.OrderInput.userName,
                typeAction: 25,
                idOrder: orderCreated[0]?.id_order,
                idState: args.OrderInput.id_state_order,
                clientId: cliente[0].idClient,
              });

              if (resultadoLog) {
                /*
              Aca estoy devolviendo si salio todo bien entonces el mensajd e respuesta de 
               codeResponse: 1,
              codeError: 0,
              */
                return {
                  id_order_response: orderCreated[0]?.id_order,
                  orderCreated: orderCreated[0],
                  codeResponse: 1,
                  codeError: 0,
                  message: "Order Subida en forma correcta",
                };
              }
            }
          }
        } catch (e) {
          /*
              Aca estoy devolviendo  que salio mal la respuesta y fallo al insertar items
               codeResponse: 2,
              codeError: 2,
              */
          return {
            id_order_response: 0,
            orderCreated: {},
            codeResponse: 2,
            codeError: 2,
            message: "error al insertar los items " + e,
          };
        }
      } else {
        return {
          id_order_response: 0,
          orderCreated: {},
          codeResponse: 3,
          codeError: 3,
          message: "faltan datos para insertar la orden ",
        };
      }
    },

    createRecibo: async (_parent: any, args: any) => {
      try {
        // Validaciones de entrada
        if (!args.ReciboInput) {
          return {
            id_recibo: 0,
            codeResponse: 1,
            codeError: 1,
            message: "Información incompleta: falta ReciboInput",
          };
        }

        const {
          id_client,
          id_order,
          total,
          pagador,
          observacion,
          detalle_recibo,
        } = args.ReciboInput;

        // Validar campos requeridos
        if (!id_client || !id_order) {
          return {
            id_recibo: 0,
            codeResponse: 1,
            codeError: 1,
            message: "Faltan datos obligatorios: id_client o id_order",
          };
        }

        // Validar que haya detalles
        if (
          !detalle_recibo ||
          !Array.isArray(detalle_recibo) ||
          detalle_recibo.length === 0
        ) {
          return {
            id_recibo: 0,
            codeResponse: 1,
            codeError: 1,
            message: "Debe incluir al menos un detalle de pago",
          };
        }

        // PRE-VALIDAR Y CALCULAR TODO ANTES DE INSERTAR
        let arrayInsert: any[] = [];
        let montoTotal = 0;

        for (const item of detalle_recibo) {
          // Validar campos del detalle
          if (!item.id_tipo_pago || !item.monto || isNaN(Number(item.monto))) {
            return {
              id_recibo: 0,
              codeResponse: 1,
              codeError: 1,
              message: `Detalle inválido: falta id_tipo_pago o monto es inválido (${item.monto})`,
            };
          }

          const monto = Number(item.monto);

          // Validar que el monto sea positivo
          if (monto <= 0) {
            return {
              id_recibo: 0,
              codeResponse: 1,
              codeError: 1,
              message: `El monto debe ser mayor a 0 (recibido: ${monto})`,
            };
          }

          // Procesar fecha de cobro SOLO si viene el dato (para cheques)
          let fechaCobro = null;

          if (
            item.fechaCobro &&
            item.fechaCobro !== "" &&
            item.fechaCobro !== null
          ) {
            try {
              const fecha = new Date(item.fechaCobro);
              // Validar que sea una fecha válida
              if (!isNaN(fecha.getTime())) {
                fechaCobro = fecha;
              }
            } catch (e) {
              console.log("Error parseando fecha de cobro:", e);
              // fechaCobro queda null
            }
          }

          // Limpiar banco y nroCheque (quitar espacios en blanco)
          const bancoLimpio =
            item.banco && item.banco.trim() !== "" ? item.banco.trim() : null;
          const nroChequeLimpio =
            item.nro_cheque && item.nro_cheque.trim() !== ""
              ? item.nro_cheque.trim()
              : null;

          // Preparar detalle (sin idRecibo todavía)
          const detalle = {
            idOrder: Number(id_order),
            idTipoPago: Number(item.id_tipo_pago),
            banco: bancoLimpio,
            nroCheque: nroChequeLimpio,
            monto: monto,
            fechaCobro: fechaCobro, // null si no es cheque o si la fecha es inválida
          };

          montoTotal += monto;
          arrayInsert.push(detalle);
        }

        // Validar que el monto total sea positivo
        if (montoTotal <= 0) {
          return {
            id_recibo: 0,
            codeResponse: 1,
            codeError: 1,
            message: "El monto total debe ser mayor a 0",
          };
        }

        // Limpiar pagador y observacion (convertir strings vacíos a null)
        const pagadorLimpio =
          pagador && pagador.trim() !== "" ? pagador.trim() : null;
        const observacionLimpia =
          observacion && observacion.trim() !== "" ? observacion.trim() : null;

        // AHORA SÍ, INSERTAR TODO (ya validado)
        // 1. Crear el recibo con el total calculado
        const orderCreated: RecibosInsert[] = await db
          .insert(recibos)
          .values({
            idClient: Number(id_client),
            idOrder: Number(id_order),
            vendedor: args.user || "sistema",
            idStateRecibo: 1,
            total: montoTotal,
            pagador: pagadorLimpio, // null si está vacío
            fechaCreacion: new Date(),
            observacion: observacionLimpia, // null si está vacío
          })
          .returning();

        if (!orderCreated || orderCreated.length === 0) {
          return {
            id_recibo: 0,
            codeResponse: 2,
            codeError: 2,
            message: "Error al crear el recibo",
          };
        }

        const reciboId = Number(orderCreated[0]?.idRecibo);

        // 2. Agregar el idRecibo a cada detalle
        arrayInsert = arrayInsert.map((detalle) => ({
          ...detalle,
          idRecibo: reciboId,
        }));

        // 3. Insertar detalles del recibo
        try {
          const detallesInsertados = await db
            .insert(detaillRecibo)
            .values(arrayInsert)
            .returning();

          if (!detallesInsertados || detallesInsertados.length === 0) {
            return {
              id_recibo: reciboId,
              codeResponse: 3,
              codeError: 3,
              message: "Recibo creado pero sin detalles. Por favor verificar.",
            };
          }

          return {
            id_recibo: reciboId,
            codeResponse: 0,
            codeError: 0,
            message: `Recibo creado exitosamente con ${detallesInsertados.length} detalles`,
          };
        } catch (e) {
          console.error("Error al insertar detalles del recibo:", e);
          return {
            id_recibo: reciboId,
            codeResponse: 3,
            codeError: 3,
            message: "Recibo creado pero error al insertar detalles: " + e,
          };
        }
      } catch (e) {
        console.error("Error al crear recibo:", e);
        return {
          id_recibo: 0,
          codeResponse: 2,
          codeError: 2,
          message: "Error al crear el recibo: " + e,
        };
      }
    },
    resetUser: async (_parent: any, args: any) => {
      try {
        const salida = await new Promise((resolve, reject) => {
          bcrypt.hash(
            args.UserInputChange.password,
            10,
            async function (err, hash) {
              if (err) {
                console.log(err);
                throw err;
              }

              const userInsert: UserInsert[] = await db
                .update(user)
                .set({
                  password: hash,
                })
                .where(eq(user.idUser, args.UserInputChange.id_user))
                .returning();

              resolve(userInsert[0].idUser);
            },
          );
        });
        return {
          id_user_id: salida,
          codeResponse: 0,
          codeError: 0,
          message: "usuario modificado",
        };
      } catch (e) {
        console.log(e);
        return {
          id_user_id: 0,
          codeResponse: 1,
          codeError: 1,
          message: "fallo al pasar el hash de la password " + e,
        };
      }
    },
    updateUser: async (_parent: any, args: any) => {
      try {
        const input = args.UserInputChange;

        // -------------------------
        // Validaciones básicas
        // -------------------------
        if (!input?.id_user || typeof input.id_user !== "number") {
          return {
            id_user_id: 0,
            user: {},
            codeResponse: 1,
            codeError: 1001,
            message: "ID de usuario inválido",
          };
        }

        if (!input.userName || input.userName.trim().length < 3) {
          return {
            id_user_id: 0,
            user: {},
            codeResponse: 2,
            codeError: 1002,
            message: "El nombre de usuario es obligatorio",
          };
        }

        if (!input.id_profile || typeof input.id_profile !== "number") {
          return {
            id_user_id: 0,
            user: {},
            codeResponse: 3,
            codeError: 1003,
            message: "Perfil inválido",
          };
        }

        if (!input.id_state_user || typeof input.id_state_user !== "number") {
          return {
            id_user_id: 0,
            user: {},
            codeResponse: 4,
            codeError: 1004,
            message: "Estado de usuario inválido",
          };
        }

        // -------------------------
        // Update
        // -------------------------
        const userUpdated: UserUpdate[] = await db
          .update(user)
          .set({
            userName: input.userName,
            salerName: input.salerName,
            idProfile: Number(input.id_profile),
            idStateUser: Number(input.id_state_user),
            fechaCreacion: new Date(),
          })
          .where(eq(user.idUser, input.id_user))
          .returning();

        // -------------------------
        // Validar resultado
        // -------------------------
        if (!userUpdated || userUpdated.length === 0) {
          return {
            id_user_id: input.id_user,
            codeResponse: 5,
            user: {},
            codeError: 1005,
            message: "No se encontró el usuario o no hubo cambios",
          };
        }

        return {
          id_user_id: userUpdated[0]?.idUser,
          user: {
            id_user: userUpdated[0]?.idUser,
            userName: userUpdated[0]?.userName,
            salerName: userUpdated[0]?.salerName,
            id_state_user: userUpdated[0]?.idStateUser,
            id_profile: userUpdated[0]?.idProfile,
            fecha_creacion: userUpdated[0]?.fechaCreacion,
          },
          codeResponse: 0,
          codeError: 0,
          message: "Usuario modificado correctamente",
        };
      } catch (e: any) {
        console.error("Error modificando usuario:", e);

        return {
          id_user_id: 0,
          user: {},
          codeResponse: 6,
          codeError: 1500,
          message: "Error interno al modificar usuario",
        };
      }
    },
    createUser: async (_parent: any, args: any) => {
      const input = args.UserInput;

      try {
        // -------------------------
        // Validaciones
        // -------------------------
        if (!input.userName?.trim()) {
          return {
            id_user_id: 0,
            user: null,
            codeResponse: 1,
            codeError: 1,
            message: "userName requerido",
          };
        }

        if (!input.password || input.password.length < 6) {
          return {
            id_user_id: 0,
            user: null,
            codeResponse: 2,
            codeError: 2,
            message: "Password inválida",
          };
        }

        // -------------------------
        // Validar FK perfil
        // -------------------------
        const perfil = await db
          .select()
          .from(profile)
          .where(eq(profile.idProfile, Number(input.id_profile)));

        if (!perfil.length) {
          return {
            id_user_id: 0,
            user: null,
            codeResponse: 3,
            codeError: 3,
            message: "Perfil inexistente",
          };
        }

        // -------------------------
        // Validar FK estado usuario
        // -------------------------
        const estado = await db
          .select()
          .from(stateUsers)
          .where(eq(stateUsers.id_state_users, Number(input.id_state_user)));

        if (!estado.length) {
          return {
            id_user_id: 0,
            user: null,
            codeResponse: 4,
            codeError: 4,
            message: "Estado de usuario inválido",
          };
        }

        // -------------------------
        // Validar duplicado
        // -------------------------
        const duplicado = await db
          .select()
          .from(user)
          .where(eq(user.userName, input.userName));

        if (duplicado.length) {
          return {
            id_user_id: duplicado[0]?.idUser,
            user: null,
            codeResponse: 5,
            codeError: 5,
            message: "Usuario duplicado",
          };
        }

        // -------------------------
        // Hash password
        // -------------------------
        const hash = await bcrypt.hash(input.password, 10);

        // -------------------------
        // Insert (UNA sola operación crítica)
        // -------------------------
        const inserted = await db
          .insert(user)
          .values({
            userName: input.userName,
            password: hash,
            salerName: input.salerName,
            idProfile: Number(input.id_profile),
            idStateUser: Number(input.id_state_user),
          })
          .returning();

        const u: any = inserted[0];

        return {
          id_user_id: u?.idUser,
          user: {
            id_user: u.idUser,
            userName: u.userName,
            salerName: u.salerName,
            id_state_user: u.idStateUser,
            fecha_creacion: u.fechaCreacion,
            profile: {
              id_profile: perfil[0]?.idProfile,
              profileType: perfil[0]?.profileType,
            },
          },
          codeResponse: 0,
          codeError: 0,
          message: "Usuario creado correctamente",
        };
      } catch (e: any) {
        console.error("Error creando usuario:", e);

        return {
          id_user_id: 0,
          user: null,
          codeResponse: 6,
          codeError: 6,
          message: "Error interno",
        };
      }
    },
    createExternalUser: async (_parent: any, args: any) => {
      // 1. Buscar cliente con ese CUIT
      const clienteExistente = await db.query.clients.findFirst({
        where: eq(clients.cuit, args.UserExternalType.cuit),
      });

      if (!clienteExistente) {
        return {
          id_user_id: 0,
          user: null,
          codeResponse: 2,
          codeError: 2,
          message: "Este CUIT no está registrado en el sistema",
        };
      }

      // 2. Verificar si ya hay un usuario vinculado a ese cliente
      const linkExistente = await db.query.clientUserLink.findFirst({
        where: eq(clientUserLink.idClient, clienteExistente.idClient),
      });

      if (linkExistente) {
        return {
          id_user_id: 0,
          user: null,
          codeResponse: 3,
          codeError: 3,
          message: "Ya hay una cuenta registrada para esta empresa",
        };
      }
      try {
        // 4. Hashear la contraseña
        const hashedPassword = await bcrypt.hash(
          args.UserExternalType.password,
          10,
        );

        // 5. Crear el nuevo usuario (sin insertar idUser)

        const userNuevo = await db
          .insert(userWholeSaler)
          .values({
            userName: args.UserExternalType.userName,
            password: hashedPassword,
            salerName: args.UserExternalType.salerName,
            idClient: clienteExistente.idClient,
            idProfile: Number(args.UserExternalType.id_profile),
            idStateUser: Number(args.UserExternalType.id_state_user),
          })
          .returning();
        if (userNuevo) {
          // 4. Obtener ID del nuevo usuario
          const insertedUser = await db.query.userWholeSaler.findFirst({
            where: eq(user.userName, args.UserExternalType.userName),
          });
          if (insertedUser) {
            // 5. Crear vínculo pendiente
            const result = await db
              .insert(clientUserLink)
              .values({
                idClient: clienteExistente.idClient,
                idUser: insertedUser.idWholerSaler,
                status: "Approved",
              })
              .returning();
          }

          return {
            id_user_id: insertedUser?.idWholerSaler,
            user: {
              id_user: insertedUser?.idWholerSaler,
              userName: insertedUser?.userName,
              password: insertedUser?.password,
              id_client: insertedUser?.idClient,
              id_profile: insertedUser?.idProfile,
              id_state_user: insertedUser?.idStateUser,
              salerName: insertedUser?.salerName,
              fecha_creacion: insertedUser?.fechaCreacion,
            },
            codeResponse: 0,
            codeError: 0,
            message: "Registro exitoso. Esperá la aprobación.",
          };
        } else {
          return {
            id_user_id: 0,
            user: null,
            codeResponse: 2,
            codeError: 2,
            message: "Error al insertar el cliente",
          };
        }
      } catch (e) {
        console.log(e);
        throw e;
      }
    },

    deleteClient: async (_parent: any, args: any) => {
      let clientQuery: ClientSelect[] = await db
        .select()
        .from(clients)
        .where(eq(clients.cuit, String(args.ClientInput.cuit)));

      if (clientQuery[0]?.idClient) {
        try {
          const deleteUsers: ClientInsert[] = await db
            .delete(clients)
            .where(eq(clients.idClient, clientQuery[0].idClient))
            .returning();

          if (deleteUsers) {
            return {
              id_client: 0,
              codeResponse: 0,
              codeError: 0,
              message: "cliente borrado ",
            };
          }
        } catch (error) {
          return {
            id_client: 0,
            codeResponse: 1,
            codeError: 2,
            message: "Errror al borrar " + error,
          };
        }
      }
      return {
        id_client: 0,
        codeResponse: 0,
        codeError: 0,
        message: "Cliente Borrado",
      };
    },
    changeSellerOrder: async (_parent: any, args: any) => {
      if (
        args.sellerOrderInput.id_order !== null &&
        args.sellerOrderInput.vendedor !== null &&
        args.sellerOrderInput.userName !== null
      ) {
        try {
          const detaill: OrderInsert[] = await db
            .update(order)
            .set({
              vendedor: String(args.sellerOrderInput.vendedor),
              cotizador: String(args.sellerOrderInput.userName),
            })
            .where(eq(order.idOrder, Number(args.sellerOrderInput.id_order)))
            .returning();

          if (detaill[0]?.idOrder !== null) {
            const resultadoLog: EventOnOrderInsert[] = await db
              .insert(eventOnOrder)
              .values({
                userName: args.sellerOrderInput.userName,
                evento:
                  "modificaron el vendedor " + args.sellerOrderInput.vendedor,
                idOrder: args.sellerOrderInput.id_order,
              })
              .returning();
            if (resultadoLog) {
              return {
                codeResponse: 0,
                codeError: 0,
                message: "orden actualizada",
              };
            }
          } else {
            return {
              codeResponse: 1,
              codeError: 2,
              message: "Errror al cambiar estado orden ",
            };
          }
        } catch (error) {
          return {
            codeResponse: 1,
            codeError: 2,
            message: "Errror al cambiar estado orden " + error,
          };
        }
      }
      return {
        codeResponse: 1,
        codeError: 1,
        message: "orden no modificada error faltan datos",
      };
    },
    changeClient: async (_parent: any, args: any) => {
      if (
        args.clientOrderInput.id_order !== null &&
        args.clientOrderInput.client.userName !== null &&
        args.clientOrderInput.userName !== null
      ) {
        try {
          const clientBuscado: ClientSelect[] = await db
            .select()
            .from(clients)
            .where(eq(clients.cuit, String(args.clientOrderInput.client.cuit)));

          if (clientBuscado) {
            const detaill: OrderInsert[] = await db
              .update(order)
              .set({
                idClient: Number(clientBuscado[0]?.idClient),
                cotizador: String(args.clientOrderInput.userName),
              })
              .where(eq(order.idOrder, Number(args.clientOrderInput.id_order)))
              .returning();
            if (detaill[0]?.idOrder !== null) {
              const resultadoLog: EventOnOrderInsert[] = await db
                .insert(eventOnOrder)
                .values({
                  userName: args.clientOrderInput.userName,
                  evento: "cambio Cliente  " + clientBuscado[0]?.idClient,
                  idOrder: args.clientOrderInput.id_order,
                })
                .returning();
              if (resultadoLog) {
                return {
                  codeResponse: 0,
                  codeError: 0,
                  message: "orden actualizada",
                };
              }
            } else {
              return {
                codeResponse: 3,
                codeError: 3,
                message: "Errror al escribir en la tabla de log",
              };
            }
          } else {
            return {
              codeResponse: 2,
              codeError: 2,
              message: "no se encontro el cliente ",
            };
          }
        } catch (error) {
          return {
            codeResponse: 2,
            codeError: 2,
            message: "error cliente no encontrado " + error,
          };
        }
      }
      return {
        codeResponse: 1,
        codeError: 1,
        message: "orden no modificada error faltan datos",
      };
    },
    cambiarComentario: async (_parent: any, args: any) => {
      if (
        args.comentarioOrderInput.id_order !== null &&
        args.comentarioOrderInput.comentario !== null &&
        args.comentarioOrderInput.userName !== null
      ) {
        try {
          const detaill: OrderInsert[] = await db
            .update(order)
            .set({
              notesObservations: String(args.comentarioOrderInput.comentario),
              cotizador: String(args.comentarioOrderInput.userName),
            })
            .where(
              eq(order.idOrder, Number(args.comentarioOrderInput.id_order)),
            )
            .returning();
          if (detaill[0]?.idOrder !== null) {
            const resultadoLog: EventOnOrderInsert[] = await db
              .insert(eventOnOrder)
              .values({
                userName: args.comentarioOrderInput.userName,
                evento:
                  "ingresaron comentario  " +
                  args.comentarioOrderInput.userName,
                idOrder: args.comentarioOrderInput.id_order,
              })
              .returning();

            if (resultadoLog) {
              return {
                codeResponse: 0,
                codeError: 0,
                message: "orden actualizada",
              };
            }
          } else {
            return {
              codeResponse: 1,
              codeError: 2,
              message: "Errror al cambiar estado orden ",
            };
          }
        } catch (error) {
          return {
            codeResponse: 1,
            codeError: 2,
            message: "Errror al cambiar estado orden " + error,
          };
        }
      }
      return {
        codeResponse: 1,
        codeError: 1,
        message: "orden no modificada error faltan datos",
      };
    },
    changeDiscount: async (_parent: any, args: any) => {
      if (
        args.discountOrderInput.id_order !== null &&
        args.discountOrderInput.discount !== null &&
        args.discountOrderInput.userName !== null
      ) {
        try {
          const orderBuscada: OrderSelect[] = await db
            .select()
            .from(order)
            .where(eq(order.idOrder, Number(args.discountOrderInput.id_order)));
          if (orderBuscada) {
            const items: OrderDetailSelect[] = await db
              .select()
              .from(orderDetail)
              .where(
                eq(
                  orderDetail.orderId,
                  Number(args.discountOrderInput.id_order),
                ),
              );
            let subTotal = 0;

            items.map(
              (item: any) =>
                (subTotal =
                  subTotal +
                  Number(Number(item.priceDetail) * Number(item.quantity))),
            );

            let descuento = Number(
              (Number(subTotal) * Number(args.discountOrderInput.discount)) /
                100,
            );

            let subTotalNuevo = Number(subTotal - descuento);

            const clientData: ClientSelect[] = await db
              .select()
              .from(clients)
              .where(eq(clients.idClient, Number(orderBuscada[0]?.idClient)));

            let ivaNuevo = Number(
              subTotalNuevo * Number(clientData[0]?.idIva) * 1.21,
            );
            let totalNuevo = Number(subTotalNuevo + Number(ivaNuevo));
            if (
              !isNaN(subTotalNuevo) &&
              !isNaN(ivaNuevo) &&
              !isNaN(totalNuevo)
            ) {
              await db
                .update(order)
                .set({
                  discount: String(args.discountOrderInput.discount),
                  subtotal: subTotalNuevo,
                  iva: ivaNuevo,
                  total: totalNuevo,
                })
                .where(
                  eq(order.idOrder, Number(args.discountOrderInput.id_order)),
                )
                .returning();

              const resultadoLog: EventOnOrderInsert[] = await db
                .insert(eventOnOrder)
                .values({
                  userName: args.discountOrderInput.userName,
                  evento:
                    "el usuario " +
                    args.discountOrderInput.userName +
                    "aplico el descuento del " +
                    args.discountOrderInput.discount +
                    "%",
                  idOrder: args.discountOrderInput.id_order,
                })
                .returning();

              if (resultadoLog) {
                return {
                  codeResponse: 0,
                  codeError: 0,
                  message: "orden actualizada",
                };
              }
            } else {
              return {
                codeResponse: 1,
                codeError: 2,
                message: "Errror al cambiar descuento ",
              };
            }
          } else {
            return {
              codeResponse: 1,
              codeError: 2,
              message: "Errror al cambiar estado orden ",
            };
          }
        } catch (error) {
          return {
            codeResponse: 1,
            codeError: 2,
            message: "Errror al cambiar estado orden " + error,
          };
        }
      }
      return {
        codeResponse: 1,
        codeError: 1,
        message: "orden no modificada error faltan datos",
      };
    },
    changeCondIvaOrder: async (_parent: any, args: any) => {
      if (
        args.ivaComboOrderInput.id_order !== null &&
        args.ivaComboOrderInput.iva !== null &&
        args.ivaComboOrderInput.userName !== null
      ) {
        try {
          const orderBuscada: OrderSelect[] = await db
            .select()
            .from(order)
            .where(eq(order.idOrder, Number(args.ivaComboOrderInput.id_order)));
          if (orderBuscada) {
            const clientData: ClientSelect[] = await db
              .select()
              .from(clients)
              .where(eq(clients.idClient, Number(orderBuscada[0]?.idClient)));
            let ivaNuevo = 0;
            if (args.ivaComboOrderInput.iva === "100%") {
              ivaNuevo = Number(
                orderBuscada[0]?.subtotal * Number(clientData[0]?.idIva) * 1.21,
              );
            } else {
              ivaNuevo = 0;
            }

            let totalNuevo = Number(
              orderBuscada[0]?.subtotal + Number(ivaNuevo),
            );
            if (!isNaN(ivaNuevo) && !isNaN(totalNuevo)) {
              await db
                .update(order)
                .set({
                  iva: ivaNuevo,
                  total: totalNuevo,
                })
                .where(
                  eq(order.idOrder, Number(args.ivaComboOrderInput.id_order)),
                )
                .returning();

              const resultadoLog: EventOnOrderInsert[] = await db
                .insert(eventOnOrder)
                .values({
                  userName: args.ivaComboOrderInput.userName,
                  evento:
                    "El usuario " +
                    args.ivaComboOrderInput.userName +
                    " modifico el iva " +
                    args.ivaComboOrderInput.iva,
                  idOrder: args.ivaComboOrderInput.id_order,
                })
                .returning();

              if (resultadoLog) {
                return {
                  codeResponse: 0,
                  codeError: 0,
                  message: "orden actualizada",
                };
              }
            } else {
              return {
                codeResponse: 1,
                codeError: 2,
                message: "Errror al cambiar descuento ",
              };
            }
          } else {
            return {
              codeResponse: 1,
              codeError: 2,
              message: "Errror al cambiar estado orden ",
            };
          }
        } catch (error) {
          return {
            codeResponse: 1,
            codeError: 2,
            message: "Errror al cambiar estado orden " + error,
          };
        }
      }
      return {
        codeResponse: 1,
        codeError: 1,
        message: "orden no modificada error faltan datos",
      };
    },
    changeStateRecibo: async (_parent: any, args: any) => {
      if (
        !args.changeReciboInput.id_state !== null ||
        args.changeReciboInput.id_recibo !== null ||
        args.changeReciboInput.user !== null
      ) {
        try {
          let reciboMoficado: RecibosInsert[] = await db
            .update(recibos)
            .set({
              idStateRecibo: Number(args.changeReciboInput.id_state),
            })
            .where(
              eq(recibos.idRecibo, Number(args.changeReciboInput.id_recibo)),
            )
            .returning();
          if (reciboMoficado) {
            return {
              id_detaill: reciboMoficado[0]?.idRecibo,
              codeResponse: 0,
              codeError: 0,
              message: "Recibo actualizada",
            };
          }
        } catch (error) {
          return {
            id_detaill: 0,
            codeResponse: 1,
            codeError: 2,
            message: "Errror al cambiar estado recibo " + error,
          };
        }

        return {
          id_detaill: 0,
          codeResponse: 1,
          codeError: 2,
          message: "error al insertar descuentos",
        };
      }
      return {
        id_detaill: 0,
        codeResponse: 1,
        codeError: 1,
        message: "orden no modificada error faltan datos",
      };
    },

    changeState: async (_parent: any, args: any) => {
      let error = false;
      if (
        !args.changeInput.id_state !== null ||
        args.changeInput.id_order !== null ||
        args.changeInput.user !== null
      ) {
        // descontamos el stock solamente cuando el cambio de estado es a facturacion
        if (args.changeInput.id_state === 9) {
          try {
            const articulosActualizar: OrderDetailSelect[] = await db
              .select()
              .from(orderDetail)
              .where(eq(orderDetail.orderId, args.changeInput.id_order));

            if (articulosActualizar.length > 0) {
              articulosActualizar.map(async (item: any) => {
                await db
                  .update(product)
                  .set({ stock: sql`${product.stock} - ${item.quantity}` })
                  .where(eq(product.id, item.product_id));
              });
            }
          } catch (err) {
            error = true;
          }
        }

        if (!error) {
          try {
            let detaill: OrderInsert[] = await db
              .update(order)
              .set({
                idStateOrder: Number(args.changeInput.id_state),
              })
              .where(eq(order.idOrder, Number(args.changeInput.id_order)))
              .returning();

            const resultadoLog = await db.insert(auditOrder).values({
              userName: args.changeInput.userName,
              typeAction: args.changeInput.id_state,
              idOrder: args.changeInput.id_order,
              idState: args.changeInput.id_state,
              clientId: args.changeInput.id_client,
            });

            if (resultadoLog) {
              return {
                id_detaill: detaill[0]?.idOrder,
                codeResponse: 0,
                codeError: 0,
                message: "orden actualizada",
              };
            }
          } catch (error) {
            return {
              id_detaill: 0,
              codeResponse: 1,
              codeError: 2,
              message: "Errror al cambiar estado orden " + error,
            };
          }
        }
        return {
          id_detaill: 0,
          codeResponse: 1,
          codeError: 2,
          message: "error al insertar descuentos",
        };
      }
      return {
        id_detaill: 0,
        codeResponse: 1,
        codeError: 1,
        message: "orden no modificada error faltan datos",
      };
    },

    changeStateUser: async (_parent: any, args: any) => {
      if (!args.id_user !== null || args.state !== null) {
        let userQuer: any = await db
          .select()
          .from(user)
          .where(eq(user.idUser, Number(args.id_user)));

        if (userQuer) {
          try {
            const updateUser: UserInsert[] = await db
              .update(user)
              .set({
                idStateUser: args.state,
              })
              .where(eq(user.idUser, Number(args.id_user)))
              .returning();

            const updateLinkUser: ClientUserLinkInsert[] = await db
              .update(clientUserLink)
              .set({
                status: "Approved",
              })
              .where(eq(user.idUser, Number(args.id_user)))
              .returning();

            if (updateUser) {
              return {
                id_detaill: updateUser[0].idUser,
                codeResponse: 0,
                codeError: 0,
                message: "usuario no modificado",
              };
            } else {
              return {
                id_detaill: -1,
                codeResponse: 0,
                codeError: 0,
                message: "usuario no modificado",
              };
            }
          } catch (error) {
            return {
              id_detaill: -1,
              codeResponse: 0,
              codeError: 0,
              message: "usuario no modificado",
            };
          }
        } else {
          return {
            id_detaill: -1,
            codeResponse: 0,
            codeError: 0,
            message: "usuario no modificado",
          };
        }
      }
    },

    changeStateCodeBarOrder: async (_parent: any, args: any) => {
      let error = false;
      if (
        !args.changeInputOrderCodeBar.id_state !== null ||
        args.changeInputOrderCodeBar.id_order !== null ||
        args.changeInputOrderCodeBar.userName !== null
      ) {
        try {
          let detaill: OrderCodeBarInsert[] = await db
            .update(orderCodeBar)
            .set({
              idState: Number(args.changeInputOrderCodeBar.id_state),
            })
            .where(
              eq(
                orderCodeBar.idOrderCodeBar,
                Number(args.changeInputOrderCodeBar.id_order),
              ),
            )
            .returning();

          return {
            id_detaill: detaill[0]?.idOrderCodeBar,
            codeResponse: 0,
            codeError: 0,
            message: "orden actualizada",
          };
        } catch (error) {
          return {
            id_detaill: 0,
            codeResponse: 1,
            codeError: 2,
            message: "Errror al cambiar estado orden " + error,
          };
        }
      }
      return {
        id_detaill: 0,
        codeResponse: 1,
        codeError: 2,
        message: "error al insertar descuentos",
      };
    },

    updateClient: async (_parent: any, args: any) => {
      // Chequear que el cuit no este dado de alta.

      let clientQuery: any = await db
        .select()
        .from(clients)
        .where(eq(clients.cuit, args.ClientInput.cuit));

      if (clientQuery.length > 0) {
        try {
          const insertBase: ClientInsert[] = await db
            .update(clients)
            .set({
              userName: args.ClientInput.userName,
              nameStore: args.ClientInput.nameStore,
              idIva: Number(args.ClientInput.id_iva),
              cuit: args.ClientInput.cuit,
              province: args.ClientInput.province,
              city: args.ClientInput.city,
              phone: args.ClientInput.phone,
              adress: args.ClientInput.adress,
              adressShipping: args.ClientInput.adressShipping,
              email: args.ClientInput.email,
              expresso: args.ClientInput.expresso,
            })
            .where(eq(clients.idClient, Number(clientQuery[0].idClient)))
            .returning();
          if (insertBase) {
            return {
              id_client: insertBase[0]?.idClient,
              codeResponse: 0,
              codeError: 0,
              message: "Cliente modificado",
            };
          } else {
            return {
              id_client: 0,
              codeResponse: 2,
              codeError: 2,
              message: "No pudo crearse error en datos",
            };
          }
        } catch (error) {
          return {
            id_client: 0,
            codeResponse: 3,
            codeError: 3,
            message: "Error " + error,
          };
        }
      } else {
        return {
          id_client: 0,
          codeResponse: 1,
          codeError: 1,
          message: "Cuit repetido, ya existe el cliente",
        };
      }
    },
    createProduct: async (_parent: any, args: any) => {
      // Chequear que el cuit no este dado de alta.
      let productQuery: ProductSelect[] = await db
        .select()
        .from(product)
        .where(eq(product.name, String(args.ProductInput.name)));

      if (productQuery.length < 1) {
        try {
          const insertBase: ProductInsert[] = await db
            .insert(product)
            .values({
              name: args.ProductInput.name,
              description: args.ProductInput.description,
              price: args.ProductInput.price,
              idState: args.ProductInput.id_state,
              idCategory: args.ProductInput.id_category,
              stock: args.ProductInput.stock,
              codeBar: args.ProductInput.code_bar,
              avaiable: args.ProductInput.avaiable,
              dateLastModif: new Date(),
            })
            .returning();

          if (insertBase) {
            const result: LogChangeProductsInsert[] = await db
              .insert(logChangeProducts)
              .values({
                idProduct: String(insertBase[0]?.id),
                name: insertBase[0]?.name,
                description: insertBase[0]?.description,
                price: insertBase[0]?.price,
                idState: insertBase[0]?.idState,
                idCategory: insertBase[0]?.idState,
                stock: insertBase[0]?.stock,
                codeBar: insertBase[0]?.codeBar,
                avaiable: insertBase[0]?.avaiable,
                typoAccion: "Alta",
                userName: String(args.userName),
              })
              .returning();
            return {
              id: insertBase[0].id,
              codeResponse: 0,
              codeError: 0,
              message: "Cliente Creado",
            };
          } else {
            return {
              id: 0,
              codeResponse: 1,
              codeError: 2,
              message: "No pudo crearse error en datos",
            };
          }
        } catch (error) {
          console.error("error al insertar cliente", error);

          return {
            id: 0,
            codeResponse: 1,
            codeError: 2,
            message: "No pudo crearse error en datos",
          };
        }
      } else {
        return {
          id: 0,
          codeResponse: 1,
          codeError: 1,
          message: "Cuit repetido, ya existe el cliente",
        };
      }
    },

    updateProduct: async (_parent: any, args: any) => {
      // Chequear que el cuit no este dado de alta.
      const productQuery: ProductSelect[] = await db
        .select({
          id: product.id,
          name: product.name,
          description: product.description,
          price: product.price,
          idState: product.idState,
          idCategory: product.idCategory,
          stock: product.stock,
          codeBar: product.codeBar,
          avaiable: product.avaiable,
          dateLastModif: product.dateLastModif,
          createdAt: product.createdAt,
        })
        .from(product)
        .where(eq(product.name, String(args.ProductInput.name)));

      if (productQuery.length > 0) {
        try {
          const insertBase: ProductInsert[] = await db
            .update(product)
            .set({
              name: args.ProductInput.name,
              description: args.ProductInput.description,
              price: args.ProductInput.price,
              idState: args.ProductInput.id_state,
              idCategory: args.ProductInput.id_category,
              stock: args.ProductInput.stock,
              codeBar: args.ProductInput.code_bar,
              avaiable: args.ProductInput.avaiable,
            })
            .where(eq(product.id, productQuery[0].id))
            .returning();

          if (insertBase) {
            const result: LogChangeProductsInsert[] = await db
              .insert(logChangeProducts)
              .values({
                idProduct: String(productQuery[0]?.id),
                name: args.ProductInput.name,
                description: args.ProductInput.description,
                price: args.ProductInput.price,
                idState: insertBase[0]?.idState,
                idCategory: insertBase[0]?.idState,
                stock: args.ProductInput.stock,
                codeBar: insertBase[0]?.codeBar,
                avaiable: args.ProductInput.avaiable,
                typoAccion: "Modificacion",
                userName: String(args.user),
              })
              .returning();
            // registro el cambio del articulo.

            return {
              id: result[0]?.id,
              codeResponse: 0,
              codeError: 0,
              message: "Producto modificado",
            };
          } else {
            return {
              id: 0,
              codeResponse: 1,
              codeError: 2,
              message: "No pudo crearse error en datos",
            };
          }
        } catch (error) {
          console.error("error al insertar modificacion producto", error);

          return {
            id: 0,
            codeResponse: 1,
            codeError: 2,
            message: "No pudo crearse error en datos",
          };
        }
      } else {
        return {
          id: 0,
          codeResponse: 1,
          codeError: 1,
          message: "Articulo inexistente no pudo agregarse",
        };
      }
    },
    createCategoryApi: async (_parent: any, args: any) => {
      // Chequear que el cuit no este dado de alta.

      const categoryQuery: CategorySelect[] = await db
        .select()
        .from(category)
        .where(
          eq(category.category, String(args.CategoryCreateInput.category)),
        );

      if (categoryQuery.length > 0) {
        return {
          id: 0,
          codeResponse: 1,
          codeError: 1,
          message: "Categoria existente ",
        };
      } else {
        try {
          const insertBase: CategoryInsert[] = await db
            .insert(category)
            .values({
              category: args.CategoryCreateInput.category,
              orderLocation: args.CategoryCreateInput.order_location,
            })
            .returning();

          if (insertBase) {
            return {
              id: insertBase[0]?.id,
              codeResponse: 0,
              codeError: 0,
              message: "Categoria creada",
            };
          } else {
            return {
              id: 0,
              codeResponse: 1,
              codeError: 2,
              message: "No pudo crearse error en datos",
            };
          }
        } catch (error) {
          console.error("error al insertar categoria", error);

          return {
            id: 0,
            codeResponse: 1,
            codeError: 2,
            message: "No pudo crearse error en datos",
          };
        }
      }
    },

    createCategoryLocation: async (_parent: any, args: any) => {
      // Chequear que el cuit no este dado de alta.

      const categoryQuery: CategoryLocationSelect[] = await db
        .select()
        .from(categoryLocation)
        .where(
          eq(
            categoryLocation.idCategoryLocation,
            Number(args.CategoryLocationInput.category),
          ),
        );

      if (categoryQuery.length > 0) {
        return {
          id_category_location: 0,
          codeResponse: 1,
          codeError: 1,
          message: "Categoria existente ",
        };
      } else {
        try {
          const insertBase: CategoryLocationInsert[] = await db
            .insert(categoryLocation)
            .values({
              idUbication: args.CategoryLocationInput.id_ubication,
              ubicacion: args.CategoryLocationInput.ubicacion,
              descripcion: args.CategoryLocationInput.descripcion,
            })
            .returning();

          if (insertBase) {
            return {
              id_category_location: insertBase[0]?.idUbication,
              codeResponse: 0,
              codeError: 0,
              message: "Categoria creada",
            };
          } else {
            return {
              id_category_location: 0,
              codeResponse: 1,
              codeError: 2,
              message: "No pudo crearse error en datos",
            };
          }
        } catch (error) {
          console.error("error al insertar categoria", error);

          return {
            id_category_location: 0,
            codeResponse: 1,
            codeError: 2,
            message: "No pudo crearse error en datos",
          };
        }
      }
    },

    createLocation: async (_parent: any, args: any) => {
      // Chequear que el cuit no este dado de alta.
      const location: LocationProductSelect[] = await db
        .select()
        .from(locationProduct)
        .where(eq(locationProduct.nombre, args.LocationInput.nombre));

      if (location.length > 0) {
        return {
          id_category_location: 0,
          codeResponse: 1,
          codeError: 1,
          message: "Categoria existente ",
        };
      } else {
        try {
          const insertBase: LocationProductInsert[] = await db
            .insert(locationProduct)
            .values({
              //       id: locationProduct.id.default,
              nombre: String(args.LocationInput.nombre),
              idLocation: Number(args.LocationInput.id_location),
            })
            .returning();

          if (insertBase) {
            return {
              id_location: insertBase[0]?.idLocation,
              codeResponse: 0,
              codeError: 0,
              message: "Categoria creada",
            };
          } else {
            return {
              id_location: 0,
              codeResponse: 1,
              codeError: 2,
              message: "No pudo crearse error en datos",
            };
          }
        } catch (error) {
          console.error("error al insertar categoria", error);

          return {
            id_location: 0,
            codeResponse: 1,
            codeError: 2,
            message: "No pudo crearse error en datos",
          };
        }
      }
    },
    updateCategory: async (_parent: any, args: any) => {
      // Chequear que el cuit no este dado de alta.
      const categoryQuery: CategorySelect[] = await db
        .select()
        .from(category)
        .where(eq(category.id, Number(args.CategoryInput.id)));

      if (categoryQuery) {
        try {
          const insertBase: CategoryInsert[] = await db
            .update(category)
            .set({
              category: args.CategoryInput.category,
              orderLocation: args.CategoryInput.order_location,
            })
            .where(eq(category.id, Number(categoryQuery[0]?.id)))
            .returning();

          if (insertBase) {
            return {
              id: insertBase[0]?.id,
              codeResponse: 0,
              codeError: 0,
              message: "Categoria modificado",
            };
          } else {
            return {
              id: 0,
              codeResponse: 1,
              codeError: 2,
              message: "No pudo crearse error en datos",
            };
          }
        } catch (error) {
          console.error("error al insertar categoria", error);

          return {
            id: 0,
            codeResponse: 1,
            codeError: 2,
            message: "No pudo crearse error en datos",
          };
        }
      } else {
        return {
          id: 0,
          codeResponse: 1,
          codeError: 1,
          message: "Categoria no encontrada",
        };
      }
    },

    updateCategoryLocation: async (_parent: any, args: any) => {
      // Chequear que el cuit no este dado de alta.

      const categoryQuery: CategoryLocationSelect[] = await db
        .select()
        .from(categoryLocation)
        .where(
          eq(
            categoryLocation.idCategoryLocation,
            Number(args.CategoryLocationInput.id_category_location),
          ),
        );

      if (categoryQuery.length > 0) {
        try {
          const insertBase: CategoryLocationInsert[] = await db
            .update(categoryLocation)
            .set({
              idUbication: args.CategoryLocationInput.id_ubication,
              ubicacion: args.CategoryLocationInput.ubicacion,
              descripcion: args.CategoryLocationInput.descripcion,
            })
            .where(
              eq(
                categoryLocation.idCategoryLocation,
                Number(args.CategoryLocationInput.id_category_location),
              ),
            )
            .returning();

          if (insertBase) {
            return {
              id_category_location: insertBase[0]?.idCategoryLocation,
              codeResponse: 0,
              codeError: 0,
              message: "Categoria modificado",
            };
          } else {
            return {
              id_category_location: 0,
              codeResponse: 1,
              codeError: 2,
              message: "No pudo crearse error en datos",
            };
          }
        } catch (error) {
          console.error("error al insertar categoria", error);

          return {
            id_category_location: 0,
            codeResponse: 1,
            codeError: 2,
            message: "No pudo crearse error en datos",
          };
        }
      } else {
        return {
          id_category_location: 0,
          codeResponse: 1,
          codeError: 1,
          message: "Categoria no encontrada",
        };
      }
    },

    updateLocation: async (_parent: any, args: any) => {
      // Chequear que el cuit no este dado de alta.
      const location: LocationProductSelect[] = await db
        .select()
        .from(locationProduct)
        .where(eq(locationProduct.id, Number(args.LocationInput.id)));

      if (location.length > 0) {
        try {
          const insertBase: LocationProductInsert[] = await db
            .update(locationProduct)
            .set({
              idLocation: args.LocationInput.id_location,
              nombre: args.LocationInput.nombre,
            })
            .where(eq(locationProduct.id, Number(args.LocationInput.id)))
            .returning();

          if (insertBase) {
            return {
              id_location: insertBase[0]?.id,
              codeResponse: 0,
              codeError: 0,
              message: "Categoria modificado",
            };
          } else {
            return {
              id_location: 0,
              codeResponse: 1,
              codeError: 2,
              message: "No pudo crearse error en datos",
            };
          }
        } catch (error) {
          console.error("error al insertar categoria", error);

          return {
            id_location: 0,
            codeResponse: 1,
            codeError: 2,
            message: "No pudo crearse error en datos",
          };
        }
      } else {
        return {
          id_location: 0,
          codeResponse: 1,
          codeError: 1,
          message: "Categoria no encontrada",
        };
      }
    },

    insertProductOrderCodeBar: async (_parent: any, args: any) => {
      // Chequear que el cuit no este dado de alta.

      try {
        const insertBase: DetaillOrderCodeBarInsert[] = await db
          .insert(detaillOrderCodeBar)
          .values({
            //          idDetaillOrderCodeBar:detaillOrderCodeBar.idDetaillOrderCodeBar.default,
            idProduct: args.product.id,
            idOrderCodeBar: args.id_order_codeBar,
            nameProduct: args.product.name,
            price: args.product.price,
            codeBar: args.product.code_bar,
          })
          .returning();

        if (insertBase) {
          return {
            id_detaill_OrderCodeBar: insertBase[0]?.idDetaillOrderCodeBar,
            codeResponse: 0,
            codeError: 0,
            message: "Orden modificado",
          };
        } else {
          return {
            id_detaill_OrderCodeBar: 0,
            codeResponse: 1,
            codeError: 1,
            message: "No pudo crearse error en datos",
          };
        }
      } catch (error) {
        console.error("error al insertar categoria", error);

        return {
          id_detaill_OrderCodeBar: 0,
          codeResponse: 2,
          codeError: 2,
          message: "No pudo crearse error en datos",
        };
      }
    },

    deleteProductOrderCodeBar: async (_parent: any, args: any) => {
      // Chequear que el cuit no este dado de alta.

      const orderItem: DetaillOrderCodeBarSelect[] = await db
        .select()
        .from(detaillOrderCodeBar)
        .where(
          and(
            eq(detaillOrderCodeBar.idProduct, Number(args.product.id_product)),
            eq(
              detaillOrderCodeBar.idOrderCodeBar,
              Number(args.id_order_codeBar),
            ),
          ),
        );

      if (orderItem.length > 0) {
        try {
          const insertBase: DetaillOrderCodeBarInsert[] = await db
            .delete(detaillOrderCodeBar)
            .where(
              eq(
                detaillOrderCodeBar.idDetaillOrderCodeBar,
                Number(orderItem[0]?.idDetaillOrderCodeBar),
              ),
            )
            .returning();
          if (insertBase) {
            return {
              id_detaill_OrderCodeBar: insertBase[0]?.idDetaillOrderCodeBar,
              codeResponse: 0,
              codeError: 0,
              message: "Orden modificado",
            };
          } else {
            return {
              id_detaill_OrderCodeBar: 0,
              codeResponse: 1,
              codeError: 1,
              message: "No pudo crearse error en datos",
            };
          }
        } catch (error) {
          console.error("error al insertar categoria", error);

          return {
            id_detaill_OrderCodeBar: 0,
            codeResponse: 2,
            codeError: 2,
            message: "No pudo crearse error en datos",
          };
        }
      } else {
        return {
          id_detaill_OrderCodeBar: 0,
          codeResponse: 2,
          codeError: 2,
          message: "No pudo crearse error en datos",
        };
      }
    },

    createOrderArmado: async (_parent: any, args: any) => {
      // Chequear que el cuit no este dado de alta.
      let armadoOrder: OrderArmadoSelect[] = await db
        .select()
        .from(ordenArmado)
        .where(eq(ordenArmado.idOrder, Number(args.ArmadoInput.id_order)));

      if (armadoOrder.length > 0) {
        try {
          const insertBase: OrderArmadoInsert[] = await db
            .update(ordenArmado)
            .set({
              pallet: args.ArmadoInput.pallet,
              idOrder: args.ArmadoInput.id_order,
              cantidadBultos: args.ArmadoInput.cantidad_bultos,
              preparo: args.ArmadoInput.preparo,
              fechaPreparo: new Date(args.ArmadoInput.fecha_preparo),
              horaPreparo: args.ArmadoInput.hora_preparo,
              sector: args.ArmadoInput.sector,
              controlo: args.ArmadoInput.controlo,
              embalo: args.ArmadoInput.embalo,
              fechaEmbalo: new Date(args.ArmadoInput.fecha_embalo),
              horaEmbalo: args.ArmadoInput.hora_embalo,
              controlMercaderia: args.ArmadoInput.control_mercaderia,
              observaciones: args.ArmadoInput.observaciones,
              bultos: args.ArmadoInput.bultos,
              user: args.user,
            })
            .where(
              eq(
                ordenArmado.idDetalleArmado,
                Number(armadoOrder[0]?.idDetalleArmado),
              ),
            )
            .returning();

          if (insertBase) {
            return {
              id: insertBase[0]?.idDetalleArmado,
              codeResponse: 0,
              codeError: 0,
              message: "Orden actualizada",
            };
          } else {
            return {
              id: 0,
              codeResponse: 1,
              codeError: 2,
              message: "No pudo crearse error en actualizacion ",
            };
          }
        } catch (error) {
          console.error("error insertando orden armado", error);

          return {
            id: 0,
            codeResponse: 1,
            codeError: 2,
            message: "Error en datos" + error,
          };
        }
      } else {
        try {
          const insertBase: OrderArmadoInsert[] = await db
            .insert(ordenArmado)
            .values({
              idOrder: Number(args.ArmadoInput.id_order),
              pallet: args.ArmadoInput.pallet,
              cantidadBultos: args.ArmadoInput.cantidad_bultos,
              preparo: args.ArmadoInput.preparo,
              fechaPreparo: new Date(args.ArmadoInput.fecha_preparo),
              horaPreparo: args.ArmadoInput.hora_preparo,
              sector: args.ArmadoInput.sector,
              controlo: args.ArmadoInput.controlo,
              embalo: args.ArmadoInput.embalo,
              fechaEmbalo: new Date(args.ArmadoInput.fecha_embalo),
              horaEmbalo: args.ArmadoInput.hora_embalo,
              controlMercaderia: args.ArmadoInput.control_mercaderia,
              observaciones: args.ArmadoInput.observaciones,
              bultos: args.ArmadoInput.bultos,
              user: args.user,
            })
            .returning();

          if (insertBase) {
            return {
              id: insertBase[0]?.idDetalleArmado,
              codeResponse: 0,
              codeError: 0,
              message: "Orden Creada",
            };
          } else {
            return {
              id: 0,
              codeResponse: 1,
              codeError: 2,
              message: "No pudo crearse error en datos",
            };
          }
        } catch (error) {
          console.error("error al insertar orden Armado", error);

          return {
            id: 0,
            codeResponse: 1,
            codeError: 2,
            message: "Error en datos" + error,
          };
        }
      }
    },
    desloguearConcurrencia: async (_parent: any, args: any) => {
      if (args.order_id > 0) {
        try {
          const order = await db
            .select()
            .from(orderConcurrency)
            .where(eq(orderConcurrency.idOrder, parseInt(args.order_id)));

          // reviso si tengo o no un orden ingresada
          if (order.length > 0) {
            const salida: OrderConcurrencyInsert[] = await db
              .update(orderConcurrency)
              .set({
                state: "libre",
                expiration: addMinutes(new Date(), 10),
              })
              .where(
                eq(
                  orderConcurrency.idDetaillConcurrency,
                  order[0]?.idDetaillConcurrency,
                ),
              )
              .returning();

            if (salida) {
              return {
                id_detaill_concurrency: salida[0]?.idDetaillConcurrency,
                codeResponse: 0,
                codeError: 0,
                message: "Deslogueo correcto",
              };
            }
          } else {
            return {
              id_detaill_concurrency: 0,
              codeResponse: 3,
              codeError: 3,
              message: "Orden falla al registrarse",
            };
          }
        } catch (error) {
          console.error("error al insertar modificacion producto", error);

          return {
            id_detaill_concurrency: 0,
            codeResponse: 2,
            codeError: 2,
            message: "Orden vacia",
          };
        }
      } else {
        return {
          id: 0,
          codeResponse: 1,
          codeError: 1,
          message: "Articulo inexistente no pudo agregarse",
        };
      }
    },
    checkConcurrency: async (_parent: any, args: any) => {
      if (args.order_id <= 0) {
        return {
          estado: "error",
          error: 2,
          mensajeError: "Falta la orden.",
          tiempoRemanente: 0,
        };
      }

      try {
        // Obtener el estado actual de la orden desde la base de datos
        const order = await db
          .select({
            idDetaillConcurrency: orderConcurrency.idDetaillConcurrency,
            idOrder: orderConcurrency.idOrder,
            userName: orderConcurrency.userName,
            state: orderConcurrency.state,
            expiration: orderConcurrency.expiration,
          })
          .from(orderConcurrency)
          .where(eq(orderConcurrency.idOrder, parseInt(args.order_id)));

        // Si la orden ya está registrada
        if (order[0]?.idOrder) {
          // Si la orden está ocupada y el usuario es el mismo que la ocupa
          if (order[0].state === "Ocupada" && order[0].userName === args.user) {
            // Actualizamos el tiempo de expiración si el mismo usuario la ocupa
            const salida = await db
              .update(orderConcurrency)
              .set({
                expiration: addMinutes(new Date(), 20),
              })
              .where(
                eq(
                  orderConcurrency.idDetaillConcurrency,
                  order[0].idDetaillConcurrency,
                ),
              )
              .returning();

            if (salida) {
              return {
                estado: "Libre",
                error: 0,
                mensajeError: "Orden libre, tiempo renovado.",
                tiempoRemanente: 20,
              };
            }
          }

          // Si la orden está ocupada por otro usuario y el tiempo ha expirado
          const timeDiff = Number(new Date()) - Number(order[0].expiration);

          if (order[0].state === "Ocupada" && timeDiff >= 0) {
            // Si el tiempo expiró, dejamos que el usuario acceda
            const salida = await db
              .update(orderConcurrency)
              .set({
                state: "Ocupada",
                userName: args.user,
                expiration: addMinutes(new Date(), 20),
              })
              .where(
                eq(
                  orderConcurrency.idDetaillConcurrency,
                  order[0].idDetaillConcurrency,
                ),
              )
              .returning();
            if (salida) {
              await db.insert(logAccesosOrders).values({
                idOrder: args.order_id,
                userName: args.user,
                fechaLastIn: new Date(),
              });
              return {
                estado: "Libre",
                error: 0,
                mensajeError: "Orden ocupada, tiempo renovado.",
                tiempoRemanente: 20,
              };
            }
          }

          // Si la orden está libre, la ocupamos
          if (order[0].state === "libre") {
            const salida = await db
              .update(orderConcurrency)
              .set({
                state: "Ocupada",
                userName: args.user,
                expiration: addMinutes(new Date(), 20),
              })
              .where(
                eq(
                  orderConcurrency.idDetaillConcurrency,
                  order[0].idDetaillConcurrency,
                ),
              )
              .returning();

            if (salida) {
              await db.insert(logAccesosOrders).values({
                idOrder: args.order_id,
                userName: args.user,
                fechaLastIn: new Date(),
              });

              return {
                estado: "Libre",
                error: 0,
                mensajeError: "Orden libre.",
                tiempoRemanente: 20,
              };
            }
          }
        } else {
          // Si la orden no existe en la base de datos, la creamos
          const salida = await db
            .insert(orderConcurrency)
            .values({
              idOrder: parseInt(args.order_id),
              userName: args.user,
              state: "Ocupada",
              fechaLastIn: new Date(),
              expiration: addMinutes(new Date(), 20),
            })
            .returning();

          if (salida) {
            await db.insert(logAccesosOrders).values({
              idOrder: args.order_id,
              userName: args.user,
              fechaLastIn: new Date(),
            });

            return {
              estado: "Libre",
              error: 0,
              mensajeError: "Orden libre, ocupada ahora.",
              tiempoRemanente: 20,
            };
          }
        }
      } catch (error) {
        return {
          estado: "error",
          error: 1,
          mensajeError: "Error al validar la concurrencia: " + error,
          tiempoRemanente: 0,
        };
      }
    },

    desgloseOrders: async (_parent: any, args: any) => {
      // primero creamos la orden nueva con los items envaidos.
      if (args.orderOld_id > 0) {
        try {
          const orderNuevaCreada: OrderInsert[] = await db
            .insert(order)
            .values({
              //      idOrder: order.idOrder.default,
              idClient: args.OrderDesgloce.id_client,
              vendedor: args.user,
              cotizador: args.user,
              idStateOrder: 15,
              idOrigenOrder: args.OrderDesgloce.id_origen_order,
              subtotal: Number(args.OrderDesgloce.subtotal),
              total: Number(args.OrderDesgloce.total),
              discount: String(args.OrderDesgloce.discount),
              discountCode: "",
              iva: Number(args.OrderDesgloce.iva),
              dateLastModif: new Date(),
              fechaCreacion: args.OrderDesgloce.fechaCreacion,
              fechaEnvio: new Date(),
              notesObservations: args.OrderDesgloce.notes_observations,
            })
            .returning();

          if (orderNuevaCreada) {
            const arrayLocalItems: any = [];
            args.OrderDesgloce.items_detaill.map((item: any) => {
              const record = {
                order_id: orderNuevaCreada[0]?.idOrder,
                product_id: item.id,
                name: item.name,
                price_detail: item.price,
                quantity: item.cantidad,
              };
              arrayLocalItems.push(record);
            });

            const detallesOrdenesCreado: OrderDetailInsert[] = await db
              .insert(orderDetail)
              .values(arrayLocalItems)
              .returning();

            if (detallesOrdenesCreado) {
              // recuperamos los datos de la orden vieja.

              const ordenVieja: OrderSelect[] = await db
                .select()
                .from(order)
                .where(eq(order.idOrder, Number(args.orderOld_id)));

              // revisamos el cliente q tipo de iva tiene
              const clienteOrden: ClientSelect[] = await db
                .select()
                .from(clients)
                .where(eq(clients.idClient, Number(ordenVieja[0]?.idClient)));

              let subTotalFinal = ordenVieja[0]?.subtotal;
              let ivaTotal = ordenVieja[0]?.iva;
              let TotalFinal = ordenVieja[0]?.total;

              // recorremos el listado de items que vamos a borrar
              args.OrderDesgloce.items_detaill.map(async (item: any) => {
                const itemABorrar: OrderDetailSelect[] = await db
                  .select()
                  .from(orderDetail)
                  .where(
                    and(
                      eq(orderDetail.productId, Number(item.id)),
                      eq(orderDetail.orderId, Number(args.orderOld_id)),
                    ),
                  );
                if (itemABorrar) {
                  const borrar = await db
                    .delete(orderDetail)
                    .where(
                      eq(
                        orderDetail.idDetaillOrder,
                        Number(itemABorrar[0]?.idDetaillOrder),
                      ),
                    );
                }

                subTotalFinal =
                  Number(subTotalFinal) - Number(item.cantidad * item.price);
              });

              ivaTotal =
                Number(subTotalFinal) *
                Number(Number(clienteOrden[0]?.idIva) * 0.21);

              TotalFinal = Number(subTotalFinal) + Number(ivaTotal);
              // finalmente actualizamos los totales

              const ordenAnterior: OrderInsert[] = await db
                .update(order)
                .set({
                  subtotal: subTotalFinal,
                  iva: ivaTotal,
                  total: TotalFinal,
                })
                .where(eq(order.idOrder, Number(args.orderOld_id)))
                .returning();

              return {
                id_order_created: orderNuevaCreada[0]?.idOrder,
                codeResponse: 0,
                codeError: 0,
                message: "orden creada ",
              };
            }
          }
        } catch (error) {
          return {
            id_order_created: 0,
            codeResponse: 1,
            codeError: 1,
            message: "orden con error " + error,
          };
        }
      } else {
        return {
          id_order_created: 0,
          codeResponse: 2,
          codeError: 2,
          message: "orden fallo sin datos validos ",
        };
      }
    },
    createClient: async (_parent: any, args: any) => {
      const clientQuery: ClientSelect[] = await db
        .select()
        .from(clients)
        .where(eq(clients.cuit, String(args.ClientInput.cuit)));

      if (clientQuery.length < 1) {
        try {
          // el id en teoria es autoincremental le agregue un serial deberia andar
          const insertBase: ClientInsert[] = await db
            .insert(clients)
            .values({
              //         idClient: clients.idClient.default,
              userName: args.ClientInput.userName,
              nameStore: args.ClientInput.nameStore,
              idIva: args.ClientInput.id_iva,
              cuit: args.ClientInput.cuit,
              province: args.ClientInput.province,
              city: args.ClientInput.city,
              phone: args.ClientInput.phone,
              adress: args.ClientInput.adress,
              adressShipping: args.ClientInput.adress_shipping,
              email: args.ClientInput.email,
              expresso: args.ClientInput.expresso,
              fechaIngreso: new Date(),
            })
            .returning();

          if (insertBase) {
            return {
              id_client: insertBase[0]?.idClient,
              codeResponse: 0,
              codeError: 0,
              message: "Cliente Creado",
            };
          } else {
            return {
              id_client: 0,
              codeResponse: 3,
              codeError: 3,
              message: "No pudo crearse error en datos",
            };
          }
        } catch (error) {
          console.error("error al insertar cliente", error);

          return {
            id_client: 0,
            codeResponse: 2,
            codeError: 2,
            message: "Error " + error,
          };
        }
      } else {
        return {
          id_client: 0,
          codeResponse: 1,
          codeError: 1,
          message: "Cuit repetido, ya existe el cliente",
        };
      }
    },

    changeConfigurationState: async (_parent: any, args: any) => {
      // Chequear que el cuit no este dado de alta.
      const configurationSelected = await db
        .select()
        .from(configuration)
        .where(
          eq(
            configuration.tipoConfig,
            String(args.InputConfiguration.tipoConfiguration),
          ),
        );

      if (configurationSelected.length > 0) {
        try {
          const updateBase: configurationUpdate[] = await db
            .update(configuration)
            .set({
              state: not(configuration.state), // ← invierte true/false
            })
            .where(
              eq(
                configuration.tipoConfig,
                String(args.InputConfiguration.tipoConfiguration),
              ),
            )
            .returning();

          if (updateBase) {
            return {
              codeResponse: updateBase[0]?.id_configuration,
              codeError: 0,
              message: "Tabla modificada",
            };
          } else {
            return {
              codeResponse: 0,
              codeError: 1,
              message: "No se pudo modificar",
            };
          }
        } catch (error) {
          console.error("error al insertar categoria", error);

          return {
            codeResponse: 0,
            codeError: 2,
            message: "Faltan datos",
          };
        }
      } else {
        return {
          codeResponse: 0,
          codeError: 3,
          message: "Campo buscado de configuracion no encontrado ",
        };
      }
    },
  },
};

export default resolvers;
