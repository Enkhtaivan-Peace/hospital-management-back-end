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
    tableName: 'manage',
    freezeTableName: true,
    paranoid: true,
})
export class Manage extends Model {
  @Column({
      type: DataType.BOOLEAN,
      allowNull: false,
      defaultValue: true,
  })
      isAccept!: boolean

  @Column({
      type: DataType.BOOLEAN,
      allowNull: false,
      defaultValue: false,
  })
      isWarning!: boolean

  @Column({
      type: DataType.STRING(255),
      allowNull: true, // You can set to false if `bankAccount` is required
  })
      bankAccount!: string

  @Column({
      type: DataType.INTEGER.UNSIGNED,
      allowNull: true,
  })
      paymentAmount!: number

  @Column({
      type: DataType.INTEGER.UNSIGNED,
      allowNull: true,
  })
      paymentMonth!: number

  @Column({
      type: DataType.INTEGER,
      allowNull: false, // Set to false if required
      defaultValue: 10,
  })
      delayTime!: number

  @Column({
      type: DataType.TEXT,
      allowNull: true, // Set to false if required
  })
      desc!: string

  @DeletedAt
      deletionDate!: Date
}
