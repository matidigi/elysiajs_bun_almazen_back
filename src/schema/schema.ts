const schema = `

scalar DateTime
scalar Upload

type StateProduct {
  id: Int!
  state: String
}

type Category {
  id: Int!
  category: String
  order_location: String
}

type State_Recibo {
  id_state: Int
  stateRecibo: String
}
type Items_detaill_recibo {
  id_detalle_recibo: Int
  id_recibo: Int
  id_order: Int
  id_tipo_pago: Int
  banco: String
  nro_cheque: String
  monto: Float
}

type Recibo{
  id_recibo: ID!
  id_client: Int
  id_order: Int
  vendedor: String
  id_state_recibo: Int
  total: Int
  pagador: String
  fechaCreacion: DateTime
  observacion: String
  client: Clients
  items_detaill: [Items_detaill_recibo] 
  state:State_Recibo
}

type ReciboAcotado{
  id_recibo: ID
  id_client: Int
  id_order: Int
  vendedor: String
  id_state_recibo: Int
  total: Int
  state:State_Recibo
}
type Iva {
  id: Int!
  iva: String
  multiplicador: Float
}
type LogItemsOrders{
  id_log_items_orders: ID!
  userName: String
  id_order: Int
  client_id: Int
  typeAction: Int
  product_id : Int
  name: String
  price: Int
  quantity: Int
  fecha_cambio:DateTime
}
type AccionesTipo{
  id: ID!
  tipoAccion: String
}
type ResponseLogItemsOrdes{
  id_log_items_orders: ID!
  userName: String
  id_order: Int
  client_id: Int
  typeAction: Int
  product_id : Int
  name: String
  price: Int
  quantity: Int
  fecha_cambio:DateTime
  tipoAcciones:AccionesTipo
  estadoActual: String
}

type ResponseAuditoriaLog{
  id_auditOrder: ID!
  userName: String
  id_order: Int
  typeAction: Int
  id_state : Int
  fecha:DateTime
  tipoAcciones:AccionesTipo
}
type Product {
  id: ID!
  name: String!
  description: String
  price: Int
  id_state: Int
  id_category: Int
  stock: Float
  code_bar: String
  avaiable: Boolean
  state: StateProduct
  category: Category
  url_images: String
}
type LogAuditoriaOrder{
  id_auditOrder: ID!
  userName: String!
  id_order: Int
  typeAction: Int
  id_state: Int
  fecha:DateTime
}
type LogProduct {
  id: ID!
  id_product: Int
  name: String!
  description: String
  price: Int
  id_state: Int
  id_category: Int
  stock: Float
  code_bar: String
  avaiable: Boolean
  userName: String
  typoAccion:String
  fechaAccion:DateTime 
}
type StateOrder {
  id: Int!
  state: String
}
input StateOrderInput {
  id: Int!
  state: String
}

type CategoryLocation{
  id_category_location: ID!
  id_ubication: Int
  ubicacion: String
  descripcion: String
}
type LocationProduct{
  id: ID!
  id_location: Int
  nombre: String
}
type Profile {
  id_profile: Int!
  profileType: String
}
type StateUser {
  id_state_users: Int!
  state: String
}

type Detaill_Recibo{
  id_detalle_recibo: ID!
  id_recibo: Int
  id_order: Int
  id_tipo_pago: Int
  banco: Int
  nro_cheque: String
  monto : Float
  fechaPago: DateTime
  fechaCobro: DateTime
  observacion: String
}

type Clients {
  id_client: ID!
  userName: String
  nameStore: String
  id_iva: Int
  cuit:String!
  province: String
  city: String
  phone: String
  adress: String
  adress_shipping: String
  email: String
  expresso: String
  fechaIngreso: DateTime
}
input itemsBarCode{
  id: Int
	name: String
	price: Float
	id_state: Int
	id_category: Int
	code_bar: String
}

input detaillArrayBarCode{
 items : [itemsBarCode]
}

type Users{
  id_user: ID!
  userName: String
  password: String
  salerName: String
  id_profile : Int
  id_state_user: Int
  state_user: StateUser
  profile: Profile
  fecha_creacion:DateTime
}

type Order {
  id_order: ID!
  id_client: Int
  vendedor: String
  cotizador: String
  id_state_order: Int
  state: StateOrder
  id_origen_order: Int
  iva: Float
  subtotal: Float
  total: Float
  discount: String
  discountCode: String
  fechaCreacion: DateTime
  fechaEnvio: DateTime
  date_last_modif: DateTime
  notes_observations: String
  items_detaill: [OrderDetail]
}
input OrderDetailInputDesgloce{
  id: Int!
	name: String
	price: Float!
	cantidad: Int!
}

input OrderDesgloce {
  id_order: ID!
  id_client: Int
  vendedor: String
  cotizador: String
  id_state_order: Int
  id_origen_order: Int
  iva: Float
  subtotal: Float
  total: Float
  discount: Int
  discountCode: String
  notes_observations: String
  items_detaill: [OrderDetailInputDesgloce]
}
type OrderBarCode{
  id_order_codeBar: ID!
  userName: String
  id_state: Int
  fecha: DateTime
}

type itemsDetaillCodeBar{
  id_detaill_OrderCodeBar: Int
  id_product: Int
  id_orderCodeBar: Int
  nameProduct: String
  price: Int
  code_bar: String
}

type ResponseDetaillBarCodeOrder{
  id_order_codeBar: Int
  userName: String
  id_state: Int
  fecha: DateTime
  items_detaill: [itemsDetaillCodeBar]
}
type OrderWithClient{
  id_order: ID!
  id_client: Int
  vendedor: String
  cotizador: String
  id_state_order: Int
  state: StateOrder
  id_origen_order: Int
  iva: Float
  subtotal: Float
  total: Float
  discount: String
  discountCode: String
  fechaCreacion: DateTime
  fechaEnvio: DateTime
  date_last_modif: DateTime
  notes_observations: String
  items_detaill: [OrderDetail]
  client:Clients
  pagosRecibos:[ReciboAcotado!]!
}
type OrderForReport{
  id_order: ID!
  id_client: Int
  id_state_order: Int
  state: StateOrder
  id_origen_order: Int
  iva: Float
  subtotal: Float
  total: Float
  fechaCreacion: DateTime
  fechaEnvio: DateTime
  date_last_modif: DateTime
}
type OrderWithItems{
  id_order: ID!
  id_client: Int
  vendedor: String
  cotizador: String
  id_state_order: Int
  state: StateOrder
  id_origen_order: Int
  iva: Float
  subtotal: Float
  total: Float
  discount: String
  discountCode: String
  fechaCreacion: DateTime
  fechaEnvio: DateTime
  date_last_modif: DateTime
  notes_observations: String
  client:Clients
}

type OrderDetail {
  id_detaill_order: ID
  order_id: Int
  product_id: Int
  name: String
  price: Float
  quantity: Int
}

type OrderDetailResponse {
  id_detaill_order:  Int!
  product_id: Int!
  name:String!
  price_detail: Int
  quantity: Int
  product:Product
  state: StateProduct
  category: Category
}

type AuthDataClient  {
  userId: ID!
  userName:String
  salerName:String
  password:String
  id_state_user: Int
  id_client: Int
  profile:String
  token: String!
  tokenExpiration: String!
  typeResult: Int!
  mensaje: String!
}

type AuthData  {
  userId: ID!
  userName:String
  salerName:String
  password:String
  id_state_user: Int
  profile:String
  token: String!
  tokenExpiration: String!
  typeResult: Int!
  mensaje: String!
}
  

type OrderResponse {
  id_order_response: Int!
  orderCreated:Order
  codeResponse: Int!
  codeError: Int!
  message: String
}

type OrderIdResponse{
  id_order: Int
  id_client: Int
  vendedor: String
  cotizador: String
  id_state_order: Int
  id_origen_order: Int
  iva: Float
  subtotal: Float
  total: Float
  discount: String
  discountCode: String
  fechaCreacion: DateTime
  fechaEnvio: DateTime
  date_last_modif: DateTime
  notes_observations: String
  items_detaill: [OrderDetailResponse]
}


type OrderDetailLocationResponse {
  id_detaill_order:  Int!
  product_id: Int!
  name:String!
  price_detail: Int
  quantity: Int
  product:Product
  location: String
  state: StateProduct
  category: Category
}

type OrderIdLocationResponse{
  id_order: Int
  id_client: Int
  vendedor: String
  cotizador: String
  id_state_order: Int
  id_origen_order: Int
  iva: Float
  subtotal: Float
  total: Float
  discount: String
  discountCode: String
  fechaCreacion: DateTime
  fechaEnvio: DateTime
  date_last_modif: DateTime
  notes_observations: String
  items_detaill: [OrderDetailLocationResponse]
}

type Notification {
  id: ID!
  message: String
}

type RespuestaSalidaAuditoria{
  order_id: String
  fecha: DateTime
  cliente: String
  cantidades: String
}
type ResponseConsultaAuditoria{
  respuesta: [RespuestaSalidaAuditoria]
  cantidad: Int
}
type IngresosOrder{
  id_log_accesos: ID!
  id_order: Int
  userName: String
  fechaLastIn: DateTime
}


type LogAumentos{
  id_log_aumentos: ID!
  aumento: Int
  userName: String
  descripcionAumento: String
  fecha: DateTime
}
type DataInfo{
  cantOrders: Int
  cantProducts:Int
  cantClients:Int
  cantUsers: Int
  productosAgotados: Int
  productosconStock: Int
}

type ClientResponse{
  id_client: ID!
  codeResponse: Int!
  codeError: Int!
  message: String
}
type ProductResponse{
  id: ID!
  codeResponse: Int!
  codeError: Int!
  message: String
}

type CategoryResponse{
  id: ID!
  codeResponse: Int!
  codeError: Int!
  message: String
}
type ArmadoResponse{
  id: ID!
  codeResponse: Int!
  codeError: Int!
  message: String
}

type UserResponse{
  id_user_id: ID!
  user: Users
  codeResponse: Int!
  codeError: Int!
  message: String
}

type ChangeResponse{
  id_detaill: ID!
  codeResponse: Int!
  codeError: Int!
  message: String
}

type ResponseFilterCategory{
  category:[Category]
  cantidad: Int
}
type ResponseUserFilter{
  user:[Users]
  cantidad: Int
}

type ResponseFilter{
  product:[Product]
  cantidad: Int
}

type ResponseFilterLogProduct{
  logCambios:[LogProduct]
  cantidad: Int
}
type ResponseClientFilter{
  client:[Clients]
  cantidad: Int
}

type ResponseHomeQuerys{
	cantidadBandejaEntrada: String
	cantidadBandejaEntradaMesActual: String
	cantidadVentasMesActual: String
	cantidadClientesNuevosMesActual: String
	cantidadEnPreparacion: String
	cantidadenFacturacion: String
	cantidadFinalizadosMesActual: String
  cantidadPreparacionActiva: String
  cantidadPendienteEnvio: String 
}
type OrderResponseFilter {
  id_order: ID!
  id_client: Int
  vendedor: String
  cotizador: String
  id_state_order: Int
  state: StateOrder
  id_origen_order: Int
  iva: Float
  subtotal: Float
  total: Float
  discount: String
  discountCode: String
  fechaCreacion: DateTime
  fechaEnvio: DateTime
  date_last_modif: DateTime
  notes_observations: String
  client: Clients
  pagosRecibos:[ReciboAcotado]
}
type ResponseOrderFilter{
  order:[OrderResponseFilter]
  cantidad: Int
}

type StateRecibo{
  id_state: Int
  stateRecibo: String
}

type RecoboArray{
  id_recibo: ID!
  id_client: Int
  id_order: Int
  vendedor: String
  id_state_recibo: Int
  total: Float
  pagador: String
  fechaCreacion: DateTime
  observacion: String
  client: Clients

}
type ResponseReciboFilter{
  recibo:[RecoboArray]
  cantidad: Int
}
type ResponseIngresosOrdersFilter{
  ingresos:[IngresosOrder]
  cantidad: Int
}

type ResponseCambiosPreciosFilter{
  logCambiosPrecios:[LogAumentos]
  cantidad: Int
}
type ResponseCodeBarOrdersFilter{
  codeBarOrders:[OrderBarCode]
  cantidad: Int
}

type ResponseUbicationFilter{
  locationProduct:[LocationProduct]
  cantidad: Int
}
type ResponseCategoryLocationFilter{
  categoryLocation:[CategoryLocation]
  cantidad: Int
}

type ClientsLog{
  id_client: Int
  userName: String
}

type OrderLogResponseFilter {
  id_order: ID!
  id_client: Int
  vendedor: String
  cotizador: String
  id_state_order: Int
  state: StateOrder
  id_origen_order: Int
  iva: Float
  subtotal: Float
  total: Float
  discount: String
  discountCode: String
  fechaCreacion: DateTime
  fechaEnvio: DateTime
  date_last_modif: DateTime
 
}
type LogsResponseFilter {
  id_auditOrder: ID!
  userName: String!
  client_id: Int
  id_order: Int
  typeAction: Int
  id_state: Int
  fecha:DateTime
  order: OrderLogResponseFilter
  client: ClientsLog
  stateOrder : StateOrder
  typeActionOrder: AccionesTipo
}
type ResponseLogsFilter{
  logs:[LogsResponseFilter]
  cantidad: Int
}
type ResponseInsert{
  id_detalle: ID!
  codeResponse: Int!
  codeError: Int!
  message: String
}

type ResponseCategoryLocation{
  id_category_location: Int!
  codeResponse: Int!
  codeError: Int!
  message: String
}

type ResponseLocation{
  id_location: Int!
  codeResponse: Int!
  codeError: Int!
  message: String
}
  type ResponseBackup{
  success:String
  message: String
}

type ResponseCambioPrecios{
  id_log_aumentos: Int!
  codeResponse: Int!
  codeError: Int!
  message: String
}
type ResponseIdUbicationLocation{
  id_location : Int!
  nombre: String
  id : Int!
}
type responseConcurrency{
  estado: String!
  tiempoRemanente: Int!
  error: Int!
  mensajeError: String
}

type CheckDeslogueo{
  id_detaill_concurrency: ID!
  codeResponse: Int!
  codeError: Int!
  message: String
}

type responseCreateBarcodeOrder{
  id_order_codeBar: ID!
  codeResponse: Int!
  codeError: Int!
  message: String
}

type ResponseQuantityOrders{
cantidades: Int
  estado: String
}

type ResponseDesglose{
  id_order_created: ID!
  codeResponse: Int!
  codeError: Int!
  message: String
}

type responseInsertBarcodeOrder{
  id_detaill_OrderCodeBar: ID!
  codeResponse: Int!
  codeError: Int!
  message: String
}


type responseInsertOrder{
  codeResponse: Int!
  codeError: Int!
  message: String
}

type ArmadoOrder{
  id_detalle_armado: ID!
  id_order: Int
  pallet: Int
  cantidad_bultos: Int
  preparo: String
  fecha_preparo:DateTime
  hora_preparo: String
  sector: Int
  controlo: String
  embalo: String
  fecha_embalo:DateTime
  hora_embalo: String
  control_mercaderia: String
  observaciones: String
}
type Cantidades{
  cant: Int
  estado: String
}

type ventasAcumuladas{
 summaryDate:String
 ventasXmes: Float
}
type resultadosTop20{
  cantidades:Int
  articulo: String
}

type resumen{
  cantidades:Int
  mes: String
}

type detalle{
 cantidades:Int
  producto: String
  clients: Clients
  fechaOrden: DateTime
  ordenId: Int
  comentario: String
  price: Float
  stateOrder: StateOrder
  subtotal: Float
  total: Float
  iva: Float
}

type ResponseVentasArticuloPuntual{
  resumen: [resumen]
  detalle: [detalle]
}

type ResponseTop20SalesProducts{
  arrayTop20: [resultadosTop20]
  arrayTodos: [resultadosTop20]
  ventasTotales:[ventasAcumuladas]
}
type itemsReporte{
  data: [Cantidades]
  month: String
}

type armadoReporte{
  cantidadIngresados: Int
  cantidadesArray: [itemsReporte]
}

input OrderDetailInput {
  product_id: Int!
  name: String!
  price_detail: Float
  quantity: Int
}

input OrderDetailInserInput {
  product_id: Int!
  order_id: Int!
  name: String!
  price: Float
  quantity: Int
  actualState: Int
}

input ClientInput{
  userName: String
  nameStore: String
  id_iva: Int
  cuit:String!
  province: String
  city: String
  phone: String
  adress: String!
  adress_shipping: String
  email: String
  expresso: String
  fechaIngreso: String
}

input ProductInput{
  name: String!
  description: String
  price: Int
  id_state: Int
  id_category: Int
  stock: Float
  code_bar: String
  avaiable: Boolean
  url_images: String
}

input CategoryCreateInput{
  id_ubication:Int
  ubicacion: String
  descripcion: String
}

input CategoryLocationInput{
  category: String
  order_location: String
}

input LocationInput{
  nombre: String
  id: Int
}

input categoriasAumento  {
	id: Int
	categoria: String
}

input estadosBandejas {
	id: Int
	bandeja: String
}
input inputArrayCambioPrecios{
  tipoAccion: String
  monto: Int
  porcentaje: Int
  articulos: Boolean
  bandejas: Boolean
  arrayCategorias: [categoriasAumento]
  arrayEstados: [estadosBandejas]
}

input CategoryInput{
  id: Int!
  category: String
  order_location: String
}

input ArmadoInput{
  id_order: Int
  pallet: Int
  cantidad_bultos: Int
  preparo: String
  fecha_preparo:DateTime
  hora_preparo: String
  sector: Int
  controlo: String
  embalo: String
  fecha_embalo:DateTime
  hora_embalo:String
  control_mercaderia: String
  observaciones: String
  bultos: String
}
input UserInput{
  userName: String
  password: String
  salerName: String
  id_state_user: Int
  id_profile: Int
}

input UserExternalType{
  userName: String
  password: String
  salerName: String
  cuit: String
  email: String
  id_profile: Int
  id_state_user: Int
}
input UserInputChange{
  id_user: Int
  userName: String
  password: String
  salerName: String
  id_state_user: Int
  id_profile: Int
}
input ChangeInput{
  id_order: Int
  id_client: Int
  id_state: Int
  id_user: Int
  userName: String
}

input ChangeInputOrderCodeBar{
  id_order: Int
  id_state: Int
  userName: String
}
input changeReciboInput{
  id_recibo: Int
  id_state: Int
  userName: String
}

input InputFiltersProduct{
  query: String
  category: Int
	skip: Int
	take: Int
}

input InputFiltersLogProduct{
  query: String
	skip: Int
	take: Int
}

input InputFiltersCategory{
  query: String
	skip: Int
	take: Int
}

input InputFiltersUser{
  id_state: Int
  query: String
	skip: Int
	take: Int
}
input InputFiltersIdClient{
  query: String
  id_client: Int
	skip: Int
	take: Int
}

input InputFiltersClient{
  query: String
	skip: Int
	take: Int
}
input sellerOrderInput {
  id_order: Int
  vendedor: String
  userName:String
}
input comentarioOrderInput {
  id_order: Int
  comentario: String
  userName:String
}

input InputFiltersRecibo{
  queryString: String
  queryInt: Int
	skip: Int
	take: Int
  state: Int
}

input InputFiltersIngresosOrder{
  queryString: String
  queryInt: Int
	skip: Int
	take: Int
  order_id: Int
}

input InputFiltersCambioPrecios{
  queryString: String
  queryInt: Int
	skip: Int
	take: Int
}

input InputFilterBarCodeOrder{
  queryString: String
  queryInt: Int
	skip: Int
	take: Int
}
input InputFiltersCategoryLocation{
  queryString: String
  queryInt: Int
	skip: Int
	take: Int
}
input InputConfiguration{
 tipoConfiguration: String
 state: Boolean
}
input InputFilterAuditoria{
  queryString: String
  queryInt: Int
	skip: Int
	take: Int
  product_id: Int
}
input InputFiltersUbication{
  queryString: String
  queryInt: Int
	skip: Int
	take: Int
}

input clientOrderInput {
  id_order: Int
  client: ClientInput
  userName:String
}
input discountOrderInput {
  id_order: Int
  discount: Int
  userName:String
}
  input ivaComboOrderInput {
  id_order: Int
  iva: String
  userName:String
}

input InputFiltersOrder{
  queryString: String
  queryInt: Int
	skip: Int
	take: Int
  id_state: [Int]
  vendedor:String,
  id_client: Int
}

input InputFiltersLog{
  queryString: String
  queryInt: Int
	skip: Int
	take: Int
}

type ReciboResponse{
  id_recibo: ID!
  codeResponse: Int!
  codeError: Int!
  message: String
}

type ResponseConfigurationChange{
 codeResponse: Int!
  codeError: Int!
  message: String
}

type ResponseConfiguration{
  id_configuration: ID!
  tipoConfiguration: String
  state: Boolean
}

input detaill_recibo_Input{
  id_tipo_pago: Int
  banco: String
  nro_cheque: String
  monto : Int
  fechaCobro: DateTime
}

input ReciboInput{
  id_client: Int
  id_order: Int
  vendedor: String
  total: Int
  pagador: String
  observacion: String
  detalle_recibo:[detaill_recibo_Input]
}


input OrderInput{
  client: ClientInput
  countItemsSend:Int
  items_Order: [OrderDetailInput]
  vendedor: String
  cotizador: String
  id_origen_order: Int
  id_state_order: Int
  iva: Int
  subtotal: Int
  total: Int
  discount: String
  discountCode: String
  fechaCreacion: DateTime
  fechaEnvio: DateTime
  date_last_modif: DateTime
  notes_observations: String
}
input DetaillUpdateOrder{
  id_detaill_order: Int
  code_bar: String
  description: String
  id: String
  id_category: Int
  id_state: Int
  name: String
  price: Int
  quantity: Int
  stock: Int
}

type ResponseSalesArticleXMonth{
  month: String
  quantity: Int
}

type Query {
  allParameters: DataInfo
  allClient: [Clients]
  allProducts: [Product]
  allLastProducts: [Product]
  allProductsAndroid: [Product]
  allUsers:[Users]
  getCategorys: [Category!]
  getStateOrders:[StateOrder]
  getStateProducts: [StateProduct!]
  getProfiles:[Profile!]
  getStateUsers:[StateUser!]
  getOrderById(id: Int!): OrderIdResponse
  getOrderByIdLocation(id: Int!): OrderIdLocationResponse
  getProductById(id: Int!): [Product]
  getReciboById(id_recibo: Int!): Recibo
  getProductsByCategory(id_category: Int!): [Product]
  getCategoryById(id: Int!): [Category]
  getProductByFilters(InputFiltersProduct: InputFiltersProduct): ResponseFilter
  getCategorysByFilters(InputFiltersCategory: InputFiltersCategory): ResponseFilterCategory
  getClientByFilters(InputFiltersClient: InputFiltersClient): ResponseClientFilter
  getOrdersByFilters(InputFiltersOrder: InputFiltersOrder): ResponseOrderFilter
  getLogByFilters(InputFiltersLog: InputFiltersLog): ResponseLogsFilter
  getPricesProducts(products: [String!]): [Product]
  getClientById(id_client: Int!): [Clients]
  getUserById(id_user: Int!): Users
  getOrders: [OrderWithClient]
  getOrdersHeaders: [OrderWithItems]
  getOrdersByState(id_state: Int!): [OrderWithClient]
  getOrdersByStateDateFiltered(id_state: Int!,fechaIngreso: DateTime, fechaFin: DateTime): [OrderWithClient]
  getOrdersByStateOnlyHeadersReport(id_state: Int!,fechaIngreso: DateTime, fechaFin: DateTime): [OrderForReport]
  getOrdersHeadersByState(id_state: Int!): [OrderWithItems]
  getClientByCuit(cuit: String!): [Clients]
  getArmadoOrderById(id_order: Int!): [ArmadoOrder]
  getReporteByDate(fechaInicio: DateTime,fechaFin: DateTime) : armadoReporte
  getTipoIva: [Iva]
  getRecibosByFilters(InputFiltersRecibo: InputFiltersRecibo): ResponseReciboFilter
  getRecibos(id_state: Int!): [Recibo]
  getRecibosByDateFilter(id_state: Int!,fechaIngreso: DateTime, fechaFin: DateTime): [Recibo]
  getUbicationByFilters(InputFiltersUbication: InputFiltersUbication): ResponseUbicationFilter
  getCategoryLocationByFilters(InputFiltersCategoryLocation: InputFiltersCategoryLocation): ResponseCategoryLocationFilter
  getLogsByOrder(id_order: Int!): [ResponseLogItemsOrdes]
  getAuditoriaLog(id_order: Int!):[ResponseAuditoriaLog]
  getUsersByFilters(InputFiltersUser: InputFiltersUser): ResponseUserFilter
  getUsersExternalsByFilters(InputFiltersUser: InputFiltersUser): ResponseUserFilter
  getOrdersByClient(InputFiltersIdClient:InputFiltersIdClient ): ResponseOrderFilter
  getIngresosOrders(InputFiltersIngresosOrder: InputFiltersIngresosOrder): ResponseIngresosOrdersFilter
  getOrderBardCodeList(InputFilterBarCodeOrder: InputFilterBarCodeOrder, id_state: Int): ResponseCodeBarOrdersFilter
  getQuantityOrderByState (vendedor: String!): [ResponseQuantityOrders]
  getDetaillOrderBarCodeById(id: Int!): ResponseDetaillBarCodeOrder
  getCambiosPreciosOrders(InputFiltersCambioPrecios: InputFiltersCambioPrecios): ResponseCambiosPreciosFilter
  getUbicationIdLocation: [ResponseIdUbicationLocation]
  getAuditoriaByProduct(InputFilterAuditoria: InputFilterAuditoria!): ResponseConsultaAuditoria
  getReportTop20SalesProducts(fechaInicio: DateTime,fechaFin: DateTime) : ResponseTop20SalesProducts
  getReportArticleSaleBy(fechaInicio: DateTime,fechaFin: DateTime,id: Int!) :ResponseVentasArticuloPuntual
  getQuerysHome:ResponseHomeQuerys
  getLogCambiosProductos(InputFiltersLogProduct: InputFiltersLogProduct): ResponseFilterLogProduct
  getConfigurationState: [ResponseConfiguration]
  getConfigurationSingle(tipoConfiguration: String!) : Boolean
  getSalesByArticleXMonth(product: String!,fechaInicio: DateTime,fechaFin: DateTime): [ResponseSalesArticleXMonth]
}

type Mutation {
  createClient(ClientInput: ClientInput): ClientResponse
  createProduct(ProductInput: ProductInput, user: String! ): ProductResponse
  createOrderArmado(ArmadoInput: ArmadoInput!, user: String!): ArmadoResponse
  deleteClient(ClientInput: ClientInput): ClientResponse
  createUser(UserInput: UserInput): UserResponse
  createExternalUser(UserExternalType: UserExternalType):UserResponse
  updateUser(UserInputChange: UserInputChange): UserResponse
  resetUser(UserInputChange: UserInputChange): UserResponse
  createOrder(OrderInput: OrderInput!): OrderResponse
  createOrderConsignacion(OrderInput: OrderInput!): OrderResponse
  createRecibo(ReciboInput: ReciboInput!, user: String!): ReciboResponse
  changeState(changeInput: ChangeInput): ChangeResponse
  changeStateUser(id_user: Int, state: Int): ChangeResponse
  changeStateRecibo(changeReciboInput: changeReciboInput): ChangeResponse
  loginClient(userName: String!, password: String!): AuthDataClient
  loginUser(name: String!, password: String!): AuthData
  insertItemOrder(OrderDetailInserInput: OrderDetailInserInput!, user: String!): ResponseInsert
  updateClient(ClientInput: ClientInput, user: String!): ClientResponse
  updateProduct(ProductInput: ProductInput, user: String! ): ProductResponse
  updateCategory(CategoryInput: CategoryInput): CategoryResponse
  createCategoryApi(CategoryCreateInput: CategoryCreateInput): CategoryResponse
  updateItemOrderX1(ordenId: Int!,DetaillUpdateOrder: DetaillUpdateOrder!,action: String!, user: String!, estadoActual: Int!): ResponseInsert
  updateItemOrderByCant(ordenId: Int!,DetaillUpdateOrder: DetaillUpdateOrder!,cantidad: Int!, user: String!, estadoActual: Int!): ResponseInsert
  borrarItemOrder(order_id:Int, id_Detaill: Int!, user: String!, actualState: Int!): ResponseInsert
  changeSellerOrder(sellerOrderInput: sellerOrderInput!): responseInsertOrder
  cambiarComentario(comentarioOrderInput: comentarioOrderInput!): responseInsertOrder
  changeClient(clientOrderInput: clientOrderInput!): responseInsertOrder
  desloguearConcurrencia(order_id:Int): CheckDeslogueo
  checkConcurrency(order_id:Int!, user: String!): responseConcurrency
  changeDiscount(discountOrderInput: discountOrderInput!): responseInsertOrder
  changeCondIvaOrder(ivaComboOrderInput: ivaComboOrderInput!): responseInsertOrder
  createOrderBarCode( detaillArrayBarCode: detaillArrayBarCode, user: String!): responseCreateBarcodeOrder
  insertProductOrderCodeBar(id_order_codeBar: Int!, product: itemsBarCode): responseInsertBarcodeOrder
  deleteProductOrderCodeBar(id_order_codeBar: Int!, product: itemsBarCode): responseInsertBarcodeOrder
  aumentoPuntualOrder(monto:Int!, id_order: Int!, user: String!):ResponseCambioPrecios
  cambioPrecios(inputArrayCambioPrecios: inputArrayCambioPrecios, user: String!): ResponseCambioPrecios
  desgloseOrders(orderOld_id: Int!,OrderDesgloce:OrderDesgloce!,user: String!): ResponseDesglose
  createCategoryLocation(CategoryLocationInput:CategoryLocationInput!): ResponseCategoryLocation
  updateCategoryLocation(CategoryLocationInput:CategoryLocationInput!): ResponseCategoryLocation
  createLocation(LocationInput:LocationInput!): ResponseLocation
  changeStateCodeBarOrder(changeInputOrderCodeBar: ChangeInputOrderCodeBar): ChangeResponse
  updateLocation(LocationInput:LocationInput!): ResponseLocation
  backup: ResponseBackup
  changeConfigurationState(InputConfiguration: InputConfiguration!): ResponseConfigurationChange
}
`

export default schema
