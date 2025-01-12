import cron from "node-cron";
// import { RedisService } from "./common/cache/redis";
import { checkAndRenewSSL } from "./common/crons/ssl";
import { ExpressServer } from "./common/express/ExpressServer";
import { SocketService } from "./common/socket/SocketService";
import { Server as HttpServer } from "http";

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

// өдөр болгоны 18 цагт ажиллана
// cron.schedule("0 18 * * *", () => {
//   //   getSSLCertificateExpiryDate("odi-system.com");
//   checkAndRenewSSL("news.mn");
// });

//
cron.schedule("* * * * *", () => {
  //   getSSLCertificateExpiryDate("odi-system.com");
  checkAndRenewSSL("news.mn");
});
