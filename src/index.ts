import { Elysia } from "elysia";
import { createYoga } from "graphql-yoga";
import { makeExecutableSchema } from "@graphql-tools/schema";
import schema from "./schema/schema";
import resolvers from "./schema/resolver";
import { openapi, fromTypes } from "@elysiajs/openapi";
import { cors } from "@elysiajs/cors";

const executableSchema = makeExecutableSchema({
  typeDefs: schema, // ✅ aquí va tu string GraphQL
  resolvers: resolvers, // opcional, pon tus resolvers aquí
});

const yoga = createYoga({
  schema: executableSchema, // ✅ ahora sí acepta schema
});

const app = new Elysia()
  .use(openapi({ references: fromTypes() }))
  .get("/rest/products/:id", ({ params }) => {
    const id = Number(params.id);
    return 9; // Llamada a resolver o DB
  })
  .use(cors());

// 4️⃣ Ruta GraphQL
app.all("/graphql", async ({ request }) => {
  const yogaRequest = new Request(request.url, {
    method: request.method,
    headers: request.headers as HeadersInit,
    body: request.body,
  });

  // ✅ Paso ctx vacío
  const response = await yoga.handleRequest(yogaRequest, {});

  return response;
});

app.listen(3000);

console.log("server running");
