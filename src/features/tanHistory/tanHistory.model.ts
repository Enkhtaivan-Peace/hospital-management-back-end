import {
  Table,
  Model,
  Column,
  DataType,
  Length,
  Unique,
  DeletedAt,
  ForeignKey,
  BelongsTo,
  HasMany,
} from "sequelize-typescript";
import { Tan } from "../tan/tan.model";
import { Patient } from "../patient/patient.model";

@Table({
  timestamps: true,
  tableName: "tanHistory",
  paranoid: false,
})
export class TanHistory extends Model {
  // @Length({
  //   msg: "Шинжилгээний тайлбар урт 3-5000 урттай байх ёстой",
  //   min: 3,
  //   max: 5000,
  // })
  @Column({
    type: DataType.TEXT,
    allowNull: true,
  })
  desc?: string;

  @ForeignKey(() => Tan)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  tanId!: number;

  @ForeignKey(() => Patient)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  patientId!: number;

  @BelongsTo(() => Tan)
  tan!: Tan;

  @BelongsTo(() => Patient)
  patient!: Patient;
}
