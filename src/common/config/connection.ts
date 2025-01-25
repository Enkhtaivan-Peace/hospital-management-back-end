// @/connection.ts
import { Sequelize } from "sequelize-typescript";
import dotenv from "dotenv";
import { User } from "../../features/user/user.model";
import { Patient } from "../../features/patient/patient.model";
import { Diagnose } from "../../features/diagnose/diagnose.model";
import { PatientDiagnose } from "../../features/patientDiagnose/patientDiagnose.models";
import { Admin } from "../../features/admin/admin.model";
import { DiagnoseEurope } from "../../features/diagnoseEurope/diagnoseEurope.model";
import { PatientEuropeDiagnose } from "../../features/patientEuropeDiagnose/patientEuropeDiagnose.models";
import { Examination } from "../../features/examination/examination.model";
import { Tan } from "../../features/tan/tan.model";
import { TanHistory } from "../../features/tanHistory/tanHistory.model";
import { DiagnoseHistory } from "../../features/diagnoseHistory/diagnoseHistory.model";
import { HospitalService } from "../../features/hospitalService/hospitalService.model";
import { Manage } from "../../features/manage/manage.model";
import { Ssl } from "../../features/ssl/ssl.model";
import { Notification } from "../../features/notification/notification.model";
import { NotificationsUser } from "../../features/notifications-user/notificationsUser.model";

// in production
// dotenv.config({path: '/home/ubuntu/actions-runner/_work/hospital-management-back-end/hospital-management-back-end/.env'});

const path =
  process.env.NODE_ENV === "development"
    ? undefined // Use default .env in development
    : "/home/ubuntu/actions-runner/_work/hospital-management-back-end/hospital-management-back-end/.env";

dotenv.config({ path });

const connection = new Sequelize({
  dialect: "mysql",
  host: process.env.HOST,
  username: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  logging: false,
  models: [
    Admin,
    User,
    Patient,
    Diagnose,
    DiagnoseEurope,
    PatientDiagnose,
    PatientEuropeDiagnose,
    Examination,
    Tan,
    TanHistory,
    DiagnoseHistory,
    HospitalService,
    Manage,
    Ssl,
    Notification,
    NotificationsUser,
  ],
  pool: {
    max: 100,
    min: 0,
    acquire: 60000,
    idle: 10000,
  },
});

export default connection;
