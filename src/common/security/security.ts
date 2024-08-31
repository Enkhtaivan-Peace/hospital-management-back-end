import { Express } from "express";
import helmet from "helmet";
import hpp from "hpp";
import { limiter } from "./rate-limiter";

export default function securities(app: Express) {
  app.use(helmet());
  app.use(hpp());
  app.use(limiter);
}
