import { Elysia } from "elysia";
import { RecursoEndpoints } from "./RecursoEndpoints";
import { openapi } from "@elysiajs/openapi";
import cors from "@elysiajs/cors";


const MainServer = new Elysia({ prefix: '/api' })
    .use(cors())
    .use(openapi())
    .use(RecursoEndpoints)




export { MainServer };
export type MainServer = typeof MainServer
