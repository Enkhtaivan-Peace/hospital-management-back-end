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
import { PatientEuropeDiagnose } from '../patientEuropeDiagnose/patientEuropeDiagnose.models'
import { DiagnoseHistory } from '../diagnoseHistory/diagnoseHistory.model'

@Table({
    timestamps: true,
    tableName: 'diagnoseEurope',
    paranoid: true,
})
export class DiagnoseEurope extends Model {
  @Column({
      type: DataType.STRING(555),
      allowNull: false,
  })
      name!: string

  @Column({
      type: DataType.TEXT,
      allowNull: true,
  })
      description!: string

  @BelongsToMany(() => Patient, () => PatientEuropeDiagnose)
      patients!: Patient[]

  @HasMany(() => DiagnoseHistory)
      diagnoseHistories?: DiagnoseHistory[]
}
