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
import { Notification } from "../notification/notification.model";

@Table({
  timestamps: true,
  tableName: "notificationsUser",
  freezeTableName: true,
  paranoid: true,
})
export class NotificationsUser extends Model {
  @ForeignKey(() => Admin)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  adminId!: number;

  @ForeignKey(() => Notification)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  notificationId!: number;

  @Column({
    type: DataType.ENUM("pending", "sent", "failed"),
    allowNull: false,
    defaultValue: "pending",
  })
  status!: "pending" | "sent" | "failed";

  @Column({
    type: DataType.DATE,
    allowNull: true,
  })
  sentAt!: Date;

  @Column({
    type: DataType.BOOLEAN,
    allowNull: false,
    defaultValue: false,
  })
  isRead!: boolean;

  @BelongsTo(() => Admin)
  admin!: Admin;

  @BelongsTo(() => Notification)
  notification!: Notification;
}
