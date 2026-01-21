import { fastify } from "fastify";

const app = fastify();

app.get("/", () => {
  return { message: "hello" };
});

const port = Number(process.env.PORT) || 3333;

app.listen({ port }).then(() => {
  console.log(`Server is listening on http://localhost:${port}`);
});
