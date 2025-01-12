import {
    Table,
    Model,
    Column,
    DataType,
    Length,
    ForeignKey,
    BelongsTo,
} from 'sequelize-typescript'
import { Tan } from '../tan/tan.model'
import { Diagnose } from '../diagnose/diagnose.model'
import { DiagnoseEurope } from '../diagnoseEurope/diagnoseEurope.model'
import { Patient } from '../patient/patient.model'

@Table({
    timestamps: true,
    tableName: 'diagnoseHistory',
    paranoid: false,
})
export class DiagnoseHistory extends Model {
  @ForeignKey(() => Diagnose)
  @Column({
      type: DataType.INTEGER,
      allowNull: false,
  })
      diagnoseId!: number

  @ForeignKey(() => DiagnoseEurope)
  @Column({
      type: DataType.INTEGER,
      allowNull: false,
      defaultValue: 1,
  })
      diagnoseEuropeId!: number

  @ForeignKey(() => Patient)
  @Column({
      type: DataType.INTEGER,
      allowNull: false,
  })
      patientId!: number

  //   @Length({
  //     msg: "Оношийн түүхийн тайлбар урт 3-5000 урттай байх ёстой",
  //     min: 3,
  //     max: 5000,
  //   })
  @Column({
      type: DataType.TEXT,
      allowNull: true,
  })
      desc?: string

  @BelongsTo(() => Diagnose)
      diagnose!: Tan

  @BelongsTo(() => DiagnoseEurope)
      diagnoseEurope!: DiagnoseEurope

  @BelongsTo(() => Patient)
      patient!: Patient
}
