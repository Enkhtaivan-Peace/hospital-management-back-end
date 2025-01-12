import { Table, Model, Column, ForeignKey } from 'sequelize-typescript'

import { Patient } from '../patient/patient.model'
import { DiagnoseEurope } from '../diagnoseEurope/diagnoseEurope.model'

@Table({
    timestamps: true,
    tableName: 'patientDiagnoseEurope',
    paranoid: false,
})
export class PatientEuropeDiagnose extends Model {
  @ForeignKey(() => Patient)
  @Column
      patientId!: number

  @ForeignKey(() => DiagnoseEurope)
  @Column
      diagnoseEuropeId!: number
}
