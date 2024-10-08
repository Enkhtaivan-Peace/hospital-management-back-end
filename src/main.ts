// import { RedisService } from "./common/cache/redis";
import { ExpressServer } from "./common/express/ExpressServer";
import { SocketService } from "./common/socket/SocketService";
import { Server as HttpServer } from "http";
import dotenv from "dotenv";
//dotenv.config();
// import { createClient } from "redis";
// export let client = createClient();

// client.connect();
// client.on("error", (err) => console.log("Redis Client Error", err));

const port = process.env.PORT;
// new RedisService();
const expressServer = new ExpressServer(port!);
const app: HttpServer = expressServer.getHttpServer();

//new SocketService(app)
expressServer.startServer();
