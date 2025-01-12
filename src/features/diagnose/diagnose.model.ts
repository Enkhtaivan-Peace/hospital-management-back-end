import {
    Table,
    Model,
    Column,
    DataType,
    BelongsToMany,
    HasMany,
} from 'sequelize-typescript'
import { PatientDiagnose } from '../patientDiagnose/patientDiagnose.models'
import { Patient } from '../patient/patient.model'
import { DiagnoseHistory } from '../diagnoseHistory/diagnoseHistory.model'

@Table({
    timestamps: true,
    tableName: 'diagnose',
    paranoid: true,
})
export class Diagnose extends Model {
  @Column({
      type: DataType.STRING(255),
      allowNull: false,
  })
      name!: string

  @Column({
      type: DataType.TEXT,
      allowNull: true,
  })
      description!: string

  @BelongsToMany(() => Patient, () => PatientDiagnose)
      patients!: Patient[]

  @HasMany(() => DiagnoseHistory, {
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
  })
      diagnoseHistories?: DiagnoseHistory[]
}
