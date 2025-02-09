import express, { Express } from "express";
import http, { Server as HttpServer } from "http";
import { start } from "./core";
// import { cache } from '../cache/redis'
import file from "../file/file";
import logger from "../logger/morgan";
import globalCors from "../cors/cors";
import request from "../request/request";
import cookie from "../cookie/cookie";
import securities from "../security/security";
import { error } from "../error/error";
import { diagnoseRoutes } from "../../features/diagnose/diagnose.routes";
import { patientRoutes } from "../../features/patient/patient.routes";
import { patientDiagnoseRoutes } from "../../features/patientDiagnose/patientDiagnose.routers";
import { userRoutes } from "../../features/user/user.routes";
import { adminRoutes } from "../../features/admin/admin.routes";
import { diagnoseEuropeRoutes } from "../../features/diagnoseEurope/diagnoseEurope.routes";
import { patientEuropeDiagnoseRoutes } from "../../features/patientEuropeDiagnose/patientEuropeDiagnose.routers";
import { examinationRoutes } from "../../features/examination/examination.routes";
import { statsRoutes } from "../../features/stats/stat.routes";
import { tanRoutes } from "../../features/tan/tan.routes";
import { tanHistoryRoutes } from "../../features/tanHistory/tanHistory.routes";
import { diagnoseHistoryRoutes } from "../../features/diagnoseHistory/diagnoseHistory.routes";
import { homeRoutes } from "../../features/home/home.route";
import { serviceRoutes } from "../../features/hospitalService/hospitalService.routes";
import { manageRoutes } from "../../features/manage/manage.routes";
import { sslRoutes } from "../../features/ssl/ssl.routes";
import { notificationsRoutes } from "../../features/notification/notification.routes";
import { userNotificationsRoutes } from "../../features/notifications-user/notificationsUser.routes";

export class ExpressServer {
  private app: Express;
  private httpServer: HttpServer;
  private port: number | string;

  constructor(port: number | string) {
    this.app = express();
    this.httpServer = http.createServer(this.app);
    this.port = port;
    this.middlewares();
    this.allApis();
    this.errorHandlers();
  }

  public getHttpServer(): HttpServer {
    return this.httpServer;
  }

  public startServer(): void {
    void start(this.httpServer, this.port);
  }

  public middlewares() {
    // cache()
    this.app.set("trust proxy", 1); // 1 indicates the first proxy in front of your app
    file(this.app, express);
    logger(this.app);
    globalCors(this.app);
    request(this.app);
    cookie(this.app);
    securities(this.app);
  }

  public allApis() {
    homeRoutes(this.app);
    adminRoutes(this.app);
    userRoutes(this.app);
    diagnoseRoutes(this.app);
    diagnoseEuropeRoutes(this.app);
    patientRoutes(this.app);
    patientDiagnoseRoutes(this.app);
    patientEuropeDiagnoseRoutes(this.app);
    examinationRoutes(this.app);
    serviceRoutes(this.app);
    // todoRoutes(this.app)
    statsRoutes(this.app);
    tanRoutes(this.app);
    tanHistoryRoutes(this.app);
    diagnoseHistoryRoutes(this.app);
    manageRoutes(this.app);
    sslRoutes(this.app);
    notificationsRoutes(this.app);
    userNotificationsRoutes(this.app);
  }

  public errorHandlers() {
    //errors
    // apis - ийн дараа error middleware - ийг тавьж өгөх хэрэгтэй
    error(this.app);
  }
}
