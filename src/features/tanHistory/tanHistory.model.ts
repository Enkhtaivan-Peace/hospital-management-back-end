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
} from 'sequelize-typescript'
import { Tan } from '../tan/tan.model'
import { Patient } from '../patient/patient.model'

const TanRangeTypes = ['1', '2']
const TanTimeTypes = ['morning', 'afternoon', 'evening']
const TanDaruulgaTypes = ['ус', 'шөл', 'зөгийн бал', 'хярам', 'цай', 'бурам']
@Table({
    timestamps: true,
    tableName: 'tanHistory',
    paranoid: false,
})
export class TanHistory extends Model {
  @Column({
      type: DataType.TEXT,
      allowNull: true,
  })
      desc?: string

  @ForeignKey(() => Tan)
  @Column({
      type: DataType.INTEGER,
      allowNull: false,
  })
      tanId!: number

  @ForeignKey(() => Patient)
  @Column({
      type: DataType.INTEGER,
      allowNull: false,
  })
      patientId!: number

  @Column({
      type: DataType.ENUM({
          values: TanRangeTypes,
      }),
      allowNull: false,
      defaultValue: '1',
      validate: {
          isIn: {
              args: [TanRangeTypes],
              msg: `range нь зөвхөн дараах байж болно: ${TanRangeTypes.join(', ')}`,
          },
      },
  })
      rangeType?: '1' | '2'

  @Column({
      type: DataType.ENUM({
          values: TanTimeTypes,
      }),
      allowNull: false,
      defaultValue: 'morning',
      validate: {
          isIn: {
              args: [TanTimeTypes],
              msg: `tanTime нь зөвхөн дараах байж болно: ${TanTimeTypes.join(', ')}`,
          },
      },
  })
      tanTime?: 'morning' | 'afternoon' | 'evening'

  @Column({
      type: DataType.ENUM({
          values: TanDaruulgaTypes,
      }),
      allowNull: false,
      defaultValue: 'ус',
      validate: {
          isIn: {
              args: [TanDaruulgaTypes],
              msg: `daruulga нь зөвхөн дараах байж болно: ${TanDaruulgaTypes.join(
                  ', '
              )}`,
          },
      },
  })
      daruulga?: 'ус' | 'шөл' | 'зөгийн бал' | 'хярам' | 'цай' | 'бурам'

  @Column({
      type: DataType.BOOLEAN,
      allowNull: false,
      defaultValue: false,
  })
      beforeFood?: boolean

  @BelongsTo(() => Tan)
      tan!: Tan

  @BelongsTo(() => Patient)
      patient!: Patient
}
