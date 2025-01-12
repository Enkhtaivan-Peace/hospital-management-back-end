import {
    Table,
    Model,
    Column,
    DataType,
    Length,
    Unique,
    DeletedAt,
    BeforeValidate,
    BelongsToMany,
    ForeignKey,
    BelongsTo,
} from 'sequelize-typescript'
import { Diagnose } from '../diagnose/diagnose.model'
import { PatientDiagnose } from '../patientDiagnose/patientDiagnose.models'
import { DiagnoseEurope } from '../diagnoseEurope/diagnoseEurope.model'
import { PatientEuropeDiagnose } from '../patientEuropeDiagnose/patientEuropeDiagnose.models'
import { Patient } from '../patient/patient.model'

@Table({
    timestamps: true,
    tableName: 'examination',
    paranoid: true,
})
export class Examination extends Model {
  @Length({
      msg: 'Шинжилгээний нэрний урт 3-255 урттай байх ёстой',
      min: 3,
      max: 255,
  })
  @Column({
      type: DataType.STRING(255),
      allowNull: false,
  })
      name!: string

  @Length({
      msg: 'Шинжилгээний тайлбар урт 3-5000 урттай байх ёстой',
      min: 3,
      max: 5000,
  })
  @Column({
      type: DataType.TEXT,
      allowNull: true,
  })
      desc?: string

  @Column({
      type: DataType.ENUM({
          values: ['эсийн', 'багажийн', 'лабораторын'],
      }),
      allowNull: false,
  })
      type!: string

  @Column({
      type: DataType.DATE,
      allowNull: false,
  })
      givenDate!: Date

  @ForeignKey(() => Patient)
  @Column({
      type: DataType.INTEGER,
      allowNull: false,
  })
      patientId!: number

  @BelongsTo(() => Patient)
      patient!: Patient

  @DeletedAt
      deletionDate!: Date
}
