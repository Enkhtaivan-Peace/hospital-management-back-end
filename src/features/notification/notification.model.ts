import {
  Table,
  Model,
  Column,
  DataType,
  Length,
  Unique,
  DeletedAt,
  PrimaryKey,
  AutoIncrement,
  Default,
  CreatedAt,
  UpdatedAt,
  BelongsTo,
  ForeignKey,
} from "sequelize-typescript";
import { Admin } from "../admin/admin.model";

@Table({
  timestamps: true,
  tableName: "notification",
  freezeTableName: true,
  paranoid: true,
})
export class Notification extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  id!: number;

  @Column({
    type: DataType.STRING(255),
    allowNull: false,
    validate: {
      notNull: {
        msg: "гарчиг заавал оруулна уу",
      },
    },
  })
  title!: string;

  @Column({
    type: DataType.TEXT,
    allowNull: false,
    validate: {
      notNull: {
        msg: "мессеж заавал оруулна уу",
      },
    },
  })
  message!: string;

  @Default(false)
  @Column(DataType.BOOLEAN)
  isRead!: boolean;

  @Default(false)
  @Column(DataType.BOOLEAN)
  isGlobal!: boolean; // Бүх хэрэглэгчдэд хамаарах эсэх

  @ForeignKey(() => Admin)
  @Column({ type: DataType.INTEGER, allowNull: true })
  adminId!: number | null;

  @BelongsTo(() => Admin)
  admin!: Admin;

  @DeletedAt
  deletionDate!: Date;
}
