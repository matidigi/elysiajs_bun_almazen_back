import {
  pgTable,
  integer,
  varchar,
  date,
  boolean,
  serial,
  primaryKey,
  timestamp,
  real,
} from 'drizzle-orm/pg-core'
import { One, sql } from 'drizzle-orm'

import { relations } from 'drizzle-orm'

export const auditOrder = pgTable('AuditOrder', {
  idAuditOrder: serial('id_auditOrder').primaryKey().notNull(),
  userName: varchar('userName', { length: 191 }).notNull(),
  idOrder: integer('id_order').notNull(),
  typeAction: integer('typeAction').notNull(),
  idState: integer('id_state').notNull(),
  fecha: timestamp('fecha').default(sql`now()`),
  clientId: integer('client_id').notNull(),
})

export const category = pgTable('Category', {
  id: serial('id').primaryKey().notNull(),
  category: varchar('category', { length: 191 }).notNull(),
  orderLocation: varchar('order_location', { length: 191 }).notNull(),
})

export const categoryLocation = pgTable('CategoryLocation', {
  idCategoryLocation: serial('id_category_location').primaryKey().notNull(),
  idUbication: integer('id_ubication').notNull(),
  ubicacion: varchar('ubicacion', { length: 191 }).notNull(),
  descripcion: varchar('descripcion', { length: 191 }).notNull(),
})

export const orderCodeBar = pgTable('OrderCodeBar', {
  idOrderCodeBar: serial('id_order_codeBar').primaryKey().notNull(),
  userName: varchar('userName', { length: 191 }).notNull(),
  idState: integer('id_state').notNull(),
  fecha: timestamp('fecha').default(sql`now()`),
})

export const ordersBarcodeRelations = relations(orderCodeBar, ({ many }) => ({
  detaillOrderCodeBar: many(detaillOrderCodeBar),
}))

export const detaillOrderCodeBar = pgTable('DetaillOrderCodeBar', {
  idDetaillOrderCodeBar: serial('id_detaill_OrderCodeBar')
    .primaryKey()
    .notNull(),
  idOrderCodeBar: integer('id_orderCodeBar').notNull(),
  codeBar: varchar('code_bar', { length: 191 }).notNull(),
  idProduct: integer('id_product').notNull(),
  nameProduct: varchar('nameProduct', { length: 191 }).notNull(),
  price: integer('price').notNull(),
})

export const detaillOrderCodeBarRelations = relations(
  detaillOrderCodeBar,
  ({ one }) => ({
    ordenCodebar: one(orderCodeBar, {
      fields: [detaillOrderCodeBar.idDetaillOrderCodeBar],
      references: [orderCodeBar.idOrderCodeBar],
    }),
  })
)
export const detaillRecibo = pgTable('Detaill_Recibo', {
  idDetalleRecibo: serial('id_detalle_recibo').primaryKey().notNull(),
  idRecibo: integer('id_recibo').notNull(),
  idOrder: integer('id_order').notNull(),
  idTipoPago: integer('id_tipo_pago').notNull(),
  banco: varchar('banco', { length: 191 }),
  nroCheque: varchar('nro_cheque', { length: 191 }),
  monto: real('monto').notNull(),
  fechaCobro: timestamp('fechaCobro').default(sql`now()`),
})

export const discount = pgTable('Discount', {
  idDescuento: serial('id_descuento').primaryKey().notNull(),
  valorDescuento: real('valorDescuento').notNull(),
})

export const eventOnOrder = pgTable('eventOnOrder', {
  idEventOrder: serial('id_event_order').primaryKey().notNull(),
  evento: varchar('evento', { length: 191 }).notNull(),
  idOrder: integer('id_order').notNull(),
  userName: varchar('userName', { length: 191 }).notNull(),
  fechaAccion: timestamp('fechaAccion').default(sql`now()`),
})

export const locationProduct = pgTable('LocationProduct', {
  idLocation: integer('id_location').default(0).notNull(),
  nombre: varchar('nombre', { length: 191 }).notNull(),
  id: serial('id').primaryKey().notNull(),
})

export const logAccesosOrders = pgTable('LogAccesosOrders', {
  idLogAccesos: serial('id_log_accesos').primaryKey().notNull(),
  idOrder: integer('id_order').notNull(),
  userName: varchar('userName', { length: 191 }).notNull(),
  fechaLastIn: timestamp('fechaLastIn').default(sql`now()`),
})

export const logAumentos = pgTable('LogAumentos', {
  idLogAumentos: serial('id_log_aumentos').primaryKey().notNull(),
  userName: varchar('userName', { length: 191 }).notNull(),
  aumento: real('aumento').notNull(),
  descripcionAumento: varchar('descripcionAumento', { length: 191 }).notNull(),
  fecha: timestamp('fecha').default(sql`now()`),
})

export const logItemsOrders = pgTable('LogItemsOrders', {
  idLogItemsOrders: serial('id_log_items_orders').primaryKey().notNull(),
  userName: varchar('userName', { length: 191 }).notNull(),
  idOrder: integer('id_order').notNull(),
  typeAction: integer('typeAction').notNull(),
  productId: integer('product_id').notNull(),
  name: varchar('name', { length: 191 }).notNull(),
  price: real('price').notNull(),
  quantity: integer('quantity').notNull(),
  fechaCambio: timestamp('fecha_cambio').default(sql`now()`),
  actualState: integer('actual_state'),
})

export const ordenArmado = pgTable('orden_armado', {
  idDetalleArmado: serial('id_detalle_armado').primaryKey().notNull(),
  idOrder: integer('id_order').notNull(),
  pallet: integer('pallet').notNull(),
  cantidadBultos: integer('cantidad_bultos').notNull(),
  preparo: varchar('preparo', { length: 191 }).notNull(),
  fechaPreparo: timestamp('fecha_preparo').default(sql`now()`),
  sector: integer('sector').notNull(),
  controlo: varchar('controlo', { length: 191 }).notNull(),
  embalo: varchar('embalo', { length: 191 }).notNull(),
  fechaEmbalo: timestamp('fecha_embalo').default(sql`now()`),
  controlMercaderia: varchar('control_mercaderia', { length: 191 }).notNull(),
  observaciones: varchar('observaciones', { length: 191 }).notNull(),
  horaEmbalo: varchar('hora_embalo', { length: 191 }).notNull(),
  horaPreparo: varchar('hora_preparo', { length: 191 }).notNull(),
  user: varchar('user', { length: 191 }).notNull(),
  bultos: varchar('bultos', { length: 191 }),
})

export const product = pgTable('Product', {
  id: serial('id').primaryKey().notNull(),
  name: varchar('name', { length: 191 }).notNull(),
  idState: integer('id_state').notNull(),
  description: varchar('description', { length: 191 }).notNull(),
  codeBar: varchar('code_bar', { length: 191 }).notNull(),
  avaiable: boolean('avaiable').default(true),
  idCategory: integer('id_category').notNull(),
  stock: integer('stock').default(0),
  dateLastModif: timestamp('date_last_modif').default(sql`now()`),
  createdAt: timestamp('created_at').default(sql`now()`),
  price: real('price').notNull(),
})

export const orderConcurrency = pgTable('OrderConcurrency', {
  idDetaillConcurrency: serial('id_detaill_concurrency').primaryKey().notNull(),
  idOrder: integer('id_order').notNull(),
  userName: varchar('userName', { length: 191 }).notNull(),
  state: varchar('state', { length: 191 }).notNull(),
  fechaLastIn: timestamp('fechaLastIn').default(sql`now()`),
  expiration: timestamp('expiration').default(sql`now()`),
})

export const profile = pgTable('Profile', {
  idProfile: serial('id_profile').primaryKey().notNull(),
  profileType: varchar('profileType', { length: 191 }).notNull(),
})

export const recibos = pgTable('Recibos', {
  idRecibo: serial('id_recibo').primaryKey().notNull(),
  idClient: integer('id_client').notNull(),
  idOrder: integer('id_order').notNull(),
  vendedor: varchar('vendedor', { length: 191 }).notNull(),
  idStateRecibo: integer('id_state_recibo').notNull(),
  total: real('total').notNull(),
  pagador: varchar('pagador', { length: 191 }),
  fechaCreacion: timestamp('fechaCreacion').default(sql`now()`),
  observacion: varchar('observacion', { length: 191 }),
})

export const stateOrder = pgTable('StateOrder', {
  id: serial('id').primaryKey().notNull(),
  state: varchar('state', { length: 191 }).notNull(),
})

export const stateOrderCodeBar = pgTable('StateOrderCodeBar', {
  idStateOrderCodeBar: serial('id_state_order_codeBar').notNull(),
  state: varchar('state', { length: 191 }).notNull(),
})

export const stateProduct = pgTable('StateProduct', {
  id: serial('id').primaryKey().notNull(),
  state: varchar('state', { length: 191 }).notNull(),
})

export const stateRecibo = pgTable('StateRecibo', {
  idState: serial('id_state').primaryKey().notNull(),
  stateRecibo: varchar('stateRecibo', { length: 191 }).notNull(),
})

export const tablaAccionesLog = pgTable('TablaAccionesLog', {
  id: serial('id').primaryKey().notNull(),
  tipoAccion: varchar('tipoAccion', { length: 191 }).notNull(),
})

export const tipoIva = pgTable('TipoIva', {
  id: serial('id').primaryKey().notNull(),
  iva: varchar('iva', { length: 191 }).notNull(),
  multiplicador: integer('multiplicador'),
})

export const typeCobro = pgTable('TypeCobro', {
  idCobro: serial('id_cobro').primaryKey().notNull(),
  typeCobro: varchar('typeCobro', { length: 191 }).notNull(),
})

export const user = pgTable('User', {
  idUser: serial('id_user').primaryKey().notNull(),
  userName: varchar('userName', { length: 191 }).notNull(),
  password: varchar('password', { length: 191 }).notNull(),
  idProfile: integer('id_profile')
    .notNull()
    .references(() => profile.idProfile),
  idStateUser: integer('id_state_user').references(
    () => stateUsers.id_state_users
  ),
  fechaCreacion: timestamp('fecha_creacion').default(sql`now()`),
  salerName: varchar('salerName', { length: 191 }).notNull(),
})

export const stateUsers = pgTable('State_Users', {
  id_state_users: serial('id_state_users').primaryKey().notNull(),
  state: varchar('state', { length: 191 }).notNull(),
})

export const orderDetail = pgTable('OrderDetail', {
  idDetaillOrder: serial('id_detaill_order').primaryKey().notNull(),
  orderId: integer('order_id').notNull(),
  productId: integer('product_id').notNull(),
  name: varchar('name', { length: 191 }).notNull(),
  priceDetail: real('price_detail').notNull(),
  quantity: integer('quantity').notNull(),
})

export const order = pgTable('Order', {
  idOrder: serial('id_order').primaryKey().notNull(),
  idClient: integer('id_client').notNull(),
  vendedor: varchar('vendedor', { length: 191 }).notNull(),
  idStateOrder: integer('id_state_order').notNull(),
  idOrigenOrder: integer('id_origen_order').notNull(),
  iva: real('iva').notNull(),
  subtotal: real('subtotal').notNull(),
  total: real('total').notNull(),
  discount: varchar('discount', { length: 191 }).notNull(),
  discountCode: varchar('discountCode', { length: 191 }).notNull(),
  dateLastModif: timestamp('date_last_modif').default(sql`now()`),
  fechaCreacion: timestamp('fechaCreacion').default(sql`now()`),
  fechaEnvio: timestamp('fechaEnvio').default(sql`now()`),
  notesObservations: varchar('notes_observations', { length: 191 }),
  cotizador: varchar('cotizador', { length: 191 }),
})

export const clients = pgTable('Clients', {
  idClient: serial('id_client').primaryKey().notNull(),
  userName: varchar('userName', { length: 191 }).notNull(),
  nameStore: varchar('nameStore', { length: 191 }).notNull(),
  idIva: integer('id_iva').notNull(),
  cuit: varchar('cuit', { length: 191 }).notNull().unique(),
  province: varchar('province', { length: 191 }),
  city: varchar('city', { length: 191 }),
  phone: varchar('phone', { length: 191 }),
  adress: varchar('adress', { length: 191 }),
  email: varchar('email', { length: 191 }),
  expresso: varchar('expresso', { length: 191 }),
  fechaIngreso: timestamp('fechaIngreso').default(sql`now()`),
  adressShipping: varchar('adress_shipping', { length: 191 }),
})
export const configuration = pgTable('Configuration', {
  id_configuration: serial('id_configuration').primaryKey().notNull(),
  tipoConfig: varchar('tipoConfiguration', { length: 191 }),
  state: boolean('state').default(true),
})

export const logChangeProducts = pgTable('LogChangeProducts', {
  id: serial('id').primaryKey().notNull(),
  idProduct: varchar('id_product', { length: 30 }).notNull(),
  name: varchar('name', { length: 191 }).notNull(),
  idState: integer('id_state').notNull(),
  description: varchar('description', { length: 191 }).notNull(),
  codeBar: varchar('code_bar', { length: 191 }).notNull(),
  avaiable: boolean('avaiable').default(true),
  idCategory: integer('id_category').notNull(),
  stock: integer('stock').default(0),
  dateLastModif: timestamp('date_last_modif', {
    mode: 'string',
  }).defaultNow(),
  createdAt: timestamp('created_at', { mode: 'string' }).defaultNow(),
  price: real('price').notNull(),
  userName: varchar('userName', { length: 191 }).notNull(),
  typoAccion: varchar('typoAccion', { length: 20 }),
  fechaAccion: timestamp('fechaAccion', { mode: 'string' }).defaultNow(),
})

export const clientUserLink = pgTable('ClientUserLink', {
  id: serial('id_client_user').primaryKey().notNull(),

  idClient: integer('id_client')
    .notNull()
    .references(() => clients.idClient),

  idUser: integer('id_user')
    .notNull()
    .references(() => user.idUser),
  fechaUltimoCambio: timestamp('fecha_ultimo_cambio').default(sql`now()`),
  fechaAlta: timestamp('fecha_alta').default(sql`now()`),
  status: varchar('status', { length: 20 }).notNull(), // valores: 'pending', 'approved', 'rejected'
})

export const userWholeSaler = pgTable('User_WholeSaler', {
  idWholerSaler: serial('id_wholeSaler').primaryKey().notNull(),
  userName: varchar('userName', { length: 191 }).notNull(),
  password: varchar('password', { length: 191 }).notNull(),
  idClient: serial('id_client').notNull(),
  idProfile: integer('id_profile')
    .notNull()
    .references(() => profile.idProfile),
  idStateUser: integer('id_state_user').references(
    () => stateUsers.id_state_users
  ),
  fechaCreacion: timestamp('fecha_creacion').default(sql`now()`),
  salerName: varchar('salerName', { length: 191 }).notNull(),
})

export const orderRelations = relations(order, ({ one, many }) => ({
  client: one(clients, {
    fields: [order.idClient],
    references: [clients.idClient],
  }),
  state: one(stateOrder, {
    fields: [order.idStateOrder],
    references: [stateOrder.id],
  }),
  items_detaill: many(orderDetail),
  auditOrder: many(auditOrder),
  pagosRecibos: many(recibos),
}))

export const clientRelations = relations(clients, ({ many }) => ({
  orden: many(order),
}))

export const orderDetailRelations = relations(orderDetail, ({ one, many }) => ({
  orden: one(order, {
    fields: [orderDetail.orderId],
    references: [order.idOrder],
  }),
  product: one(product, {
    fields: [orderDetail.productId],
    references: [product.id],
  }),
}))

export const logItemsOrdersRelations = relations(logItemsOrders, ({ one }) => ({
  tipoAcciones: one(tablaAccionesLog, {
    fields: [logItemsOrders.typeAction],
    references: [tablaAccionesLog.id],
  }),
}))

export const tablaAccionesLogRelations = relations(
  tablaAccionesLog,
  ({ one }) => ({
    logidOrder: one(logItemsOrders, {
      fields: [tablaAccionesLog.id],
      references: [logItemsOrders.typeAction],
    }),
  })
)

export const userWholeSalerRelations = relations(userWholeSaler, ({ one }) => ({
  profile: one(profile, {
    fields: [userWholeSaler.idProfile],
    references: [profile.idProfile],
  }),
  stateUsers: one(stateUsers, {
    fields: [userWholeSaler.idStateUser],
    references: [stateUsers.id_state_users],
  }),
}))

export const usersRelations = relations(user, ({ one }) => ({
  profile: one(profile, {
    fields: [user.idProfile],
    references: [profile.idProfile],
  }),
  stateUsers: one(stateUsers, {
    fields: [user.idStateUser],
    references: [stateUsers.id_state_users],
  }),
}))

export const stateOrderRelations = relations(stateOrder, ({ many }) => ({
  order: many(order),
}))

export const ProfileRelations = relations(profile, ({ many }) => ({
  usuario: many(user),
}))

export const auditOrderRelations = relations(auditOrder, ({ one }) => ({
  order: one(order, {
    fields: [auditOrder.idOrder],
    references: [order.idOrder],
  }),
}))

export const recibosRelations = relations(recibos, ({ one }) => ({
  client: one(clients, {
    fields: [recibos.idClient],
    references: [clients.idClient],
  }),
  order: one(order, {
    fields: [recibos.idOrder],
    references: [order.idOrder],
  }),
}))

export const clientsRelations = relations(clients, ({ many }) => ({
  recibos: many(recibos),
}))

export const categoryRelations = relations(category, ({ many }) => ({
  product: many(product),
}))

export const stateProductRelations = relations(stateProduct, ({ many }) => ({
  product: many(product),
}))

export const productRelations = relations(product, ({ one, many }) => ({
  detaillOrder: one(orderDetail, {
    fields: [product.id],
    references: [orderDetail.productId],
  }),
  category: one(category, {
    fields: [product.idCategory],
    references: [category.id],
  }),
  state: one(stateProduct, {
    fields: [product.idState],
    references: [stateProduct.id],
  }),
}))
export type UserSelect = typeof user.$inferSelect
export type UserUpdate = typeof user.$inferSelect
export type UserWholeSalerSelect = typeof userWholeSaler.$inferSelect
export type UserInsert = typeof user.$inferInsert
export type OrderSelect = typeof order.$inferSelect
export type OrderInsert = typeof order.$inferInsert
export type AuditOrderSelect = typeof auditOrder.$inferInsert
export type OrderDetailSelect = typeof orderDetail.$inferSelect
export type OrderDetailInsert = typeof orderDetail.$inferInsert
export type ClientSelect = typeof clients.$inferSelect
export type ClientInsert = typeof clients.$inferInsert
export type logItemsOrderInsert = typeof logItemsOrders.$inferInsert
export type ProductSelect = typeof product.$inferSelect
export type ProductInsert = typeof product.$inferInsert
export type OrderConcurrencySelect = typeof orderConcurrency.$inferSelect
export type OrderConcurrencyInsert = typeof orderConcurrency.$inferInsert
export type OrderArmadoSelect = typeof ordenArmado.$inferSelect
export type OrderArmadoInsert = typeof ordenArmado.$inferInsert
export type OrderCodeBarSelect = typeof orderCodeBar.$inferSelect
export type OrderCodeBarInsert = typeof orderCodeBar.$inferInsert
export type RecibosSelect = typeof recibos.$inferSelect
export type RecibosInsert = typeof recibos.$inferInsert
export type LogAumentosSelect = typeof logAumentos.$inferSelect
export type LogAumentosInsert = typeof logAumentos.$inferInsert
export type EventOnOrderInsert = typeof eventOnOrder.$inferSelect
export type EventOnOrderSelect = typeof eventOnOrder.$inferInsert
export type CategoryInsert = typeof category.$inferSelect
export type CategorySelect = typeof category.$inferInsert
export type CategoryLocationInsert = typeof categoryLocation.$inferSelect
export type CategoryLocationSelect = typeof categoryLocation.$inferInsert
export type LocationProductInsert = typeof locationProduct.$inferSelect
export type LocationProductSelect = typeof locationProduct.$inferInsert
export type DetaillOrderCodeBarInsert = typeof detaillOrderCodeBar.$inferSelect
export type DetaillOrderCodeBarSelect = typeof detaillOrderCodeBar.$inferInsert
export type LogChangeProductsSelect = typeof logChangeProducts.$inferSelect
export type LogChangeProductsInsert = typeof logChangeProducts.$inferInsert
export type ClientUserLinkInsert = typeof clientUserLink.$inferInsert
export type configurationSelect = typeof configuration.$inferSelect
export type configurationUpdate = typeof configuration.$inferInsert
