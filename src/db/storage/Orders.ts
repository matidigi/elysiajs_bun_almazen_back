/*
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
*/

export const Orders = []
