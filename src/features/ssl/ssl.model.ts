import {
    Table,
    Model,
    Column,
    DataType,
    Length,
    Unique,
    DeletedAt,
} from 'sequelize-typescript'

@Table({
    timestamps: true,
    tableName: 'ssl',
    freezeTableName: true,
})
export class Ssl extends Model {
  @Column({
      type: DataType.STRING(255),
      allowNull: true,
  })
      subject?: string

  @Column({
      type: DataType.DATE,
      allowNull: false,
  })
      validFrom!: string

  @Column({
      type: DataType.DATE,
      allowNull: false,
  })
      validTo!: string

  @Column({
      type: DataType.BOOLEAN,
      allowNull: false,
      defaultValue: false,
  })
      isRenew!: boolean

  @Column({
      type: DataType.TEXT,
      allowNull: true, // Set to false if required
  })
      desc?: string
}
