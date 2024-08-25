import { Table, Model, Column, ForeignKey } from "sequelize-typescript";

import { Patient } from "../patient/patient.model";
import { Diagnose } from "../diagnose/diagnose.model";
import { DiagnoseEurope } from "../diagnoseEurope/diagnoseEurope.model";

@Table({
  timestamps: true,
  tableName: "patientDiagnose",
  paranoid: false,
})
export class PatientDiagnose extends Model {
  @ForeignKey(() => Patient)
  @Column
  patientId!: number;

  @ForeignKey(() => Diagnose)
  @Column
  diagnoseId!: number;
}
