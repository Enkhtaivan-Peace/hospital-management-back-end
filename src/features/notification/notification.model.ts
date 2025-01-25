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
  HasMany,
} from "sequelize-typescript";
import { Admin } from "../admin/admin.model";
import { NotificationsUser } from "../notifications-user/notificationsUser.model";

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

  @Column({
    type: DataType.DATE,
    allowNull: true,
  })
  scheduledAt!: Date;

  @HasMany(() => NotificationsUser)
  userNotifications!: NotificationsUser[];

  @DeletedAt
  deletionDate!: Date;
}
