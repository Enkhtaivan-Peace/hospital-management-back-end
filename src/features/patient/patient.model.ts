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
    HasMany,
} from 'sequelize-typescript'
import { Diagnose } from '../diagnose/diagnose.model'
import { PatientDiagnose } from '../patientDiagnose/patientDiagnose.models'
import { DiagnoseEurope } from '../diagnoseEurope/diagnoseEurope.model'
import { PatientEuropeDiagnose } from '../patientEuropeDiagnose/patientEuropeDiagnose.models'
import { Examination } from '../examination/examination.model'
import { TanHistory } from '../tanHistory/tanHistory.model'
import { DiagnoseHistory } from '../diagnoseHistory/diagnoseHistory.model'
import { HospitalService } from '../hospitalService/hospitalService.model'

@Table({
    timestamps: true,
    tableName: 'patient',
    paranoid: true,
})
export class Patient extends Model {
  @Length({
      msg: 'Үйлчлүүлэгчийн нэрний урт 3-255 урттай байх ёстой',
      min: 3,
      max: 255,
  })
  @Column({
      type: DataType.STRING(255),
      allowNull: false,
  })
      name!: string

  @Unique({
      name: 'registerNumber',
      msg: 'Регистер талбарын утга давхардахгүй байх ёстой',
  })
  @Column({
      type: DataType.STRING(10),
      allowNull: false,
  })
      registerNumber!: string

  @Length({
      msg: 'Үйлчлүүлэгчийн нэрний урт 3-255 урттай байх ёстой',
      min: 3,
      max: 255,
  })
  @Column({
      type: DataType.TEXT,
      allowNull: false,
  })
      address!: string

  @Column({
      type: DataType.BOOLEAN,
      defaultValue: true,
  })
      isUb!: boolean
  @Column({
      type: DataType.INTEGER,
      allowNull: false,
  })
      age!: number

  @Column({
      type: DataType.STRING(8),
      allowNull: true,
      validate: {
          is: /^[0-9]{8}$/, // Regex for exactly 8 digits
      },
  })
      phone?: string

  @Column({
      type: DataType.BOOLEAN,
      defaultValue: true,
  })
      gender!: boolean

  @Column({
      type: DataType.TEXT,
      allowNull: true,
  })
      desc?: string

  @Column({
      type: DataType.BOOLEAN,
      defaultValue: false,
  })
      isInControl?: boolean

  @Column({
      type: DataType.TEXT,
      defaultValue: null,
  })
      visitedDates?: string

  @DeletedAt
      deletionDate!: Date

  @BelongsToMany(() => Diagnose, () => PatientDiagnose)
      diagnoses!: Diagnose[]

  @BelongsToMany(() => DiagnoseEurope, () => PatientEuropeDiagnose)
      europeDiagnoses!: DiagnoseEurope[]

  @HasMany(() => Examination, {
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
  })
      examinations!: Examination[]

  @HasMany(() => TanHistory, {
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
  })
      tanHistories?: TanHistory[]

  @HasMany(() => DiagnoseHistory, {
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
  })
      diagnoseHistories?: DiagnoseHistory[]

  @HasMany(() => HospitalService, {
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
  })
      services?: HospitalService[]
}
