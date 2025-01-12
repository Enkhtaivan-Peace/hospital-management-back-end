import {
    Table,
    Model,
    Column,
    DataType,
    Length,
    DeletedAt,
    BelongsTo,
    ForeignKey,
} from 'sequelize-typescript'
import { Patient } from '../patient/patient.model'

const ServiceTypes = ['firstTime', 'reTime']

@Table({
    timestamps: true,
    tableName: 'service',
    paranoid: false, // If you want soft deletes, change to true
})
export class HospitalService extends Model {
  @ForeignKey(() => Patient)
  @Column({
      type: DataType.INTEGER,
      allowNull: false,
  })
      patientId!: number

  @Column({
      type: DataType.ENUM({
          values: ServiceTypes,
      }),
      allowNull: false,
      defaultValue: 'firstTime',
      validate: {
          isIn: {
              args: [ServiceTypes],
              msg: `type нь зөвхөн дараах байж болно: ${ServiceTypes.join(', ')}`,
          },
      },
  })
      type!: 'firstTime' | 'reTime'

  @BelongsTo(() => Patient)
      patient!: Patient
}
