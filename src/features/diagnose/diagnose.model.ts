import {
  Table,
  Model,
  Column,
  DataType,
  BelongsToMany,
} from "sequelize-typescript";
import { PatientDiagnose } from "../patientDiagnose/patientDiagnose.models";
import { Patient } from "../patient/patient.model";

@Table({
  timestamps: true,
  tableName: "diagnose",
  paranoid: true,
})
export class Diagnose extends Model {
  @Column({
    type: DataType.STRING(255),
    allowNull: false,
  })
  name!: string;

  @Column({
    type: DataType.TEXT,
    allowNull: true,
  })
  description!: string;

  @BelongsToMany(() => Patient, () => PatientDiagnose)
  patients!: Patient[];
}
