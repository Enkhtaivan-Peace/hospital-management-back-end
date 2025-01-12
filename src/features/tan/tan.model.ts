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
    HasMany,
} from 'sequelize-typescript'
import { Diagnose } from '../diagnose/diagnose.model'
import { PatientDiagnose } from '../patientDiagnose/patientDiagnose.models'
import { DiagnoseEurope } from '../diagnoseEurope/diagnoseEurope.model'
import { PatientEuropeDiagnose } from '../patientEuropeDiagnose/patientEuropeDiagnose.models'
import { Patient } from '../patient/patient.model'
import { TanHistory } from '../tanHistory/tanHistory.model'

@Table({
    timestamps: true,
    tableName: 'tan',
    paranoid: false,
})
export class Tan extends Model {
  @Unique({
      name: 'name',
      msg: 'Тангийн нэр талбарын утга давхардахгүй байх ёстой',
  })
  @Length({
      msg: 'Тангийн нэрний урт 3-255 урттай байх ёстой',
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

  @HasMany(() => TanHistory)
      tanHistories?: TanHistory[]
}
