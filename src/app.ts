import "dotenv/config";
import { fastify } from "fastify";
import { env } from "./utils/env";

const app = fastify();

app.get("/", () => {
  return { message: "hello" };
});

const port = Number(env.PORT) || 3333;

// test commit

app.listen({ port }).then(() => {
  console.log(`Server is listening on http://localhost:${port}`);
});
