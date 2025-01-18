import {
  Table,
  Model,
  Column,
  DataType,
  Length,
  Unique,
  DeletedAt,
  Is,
  BeforeCreate,
  HasMany,
} from "sequelize-typescript";
import * as bcrypt from "bcrypt";
import { Notification } from "../notification/notification.model";

const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
const Roles = ["super-admin", "crud", "editor", "writer", "observer"];
// super-admin - бүх үйлдэл + admin crud
// crud - crud үйлдэл
// editor - create + read + update
// writer - read + create
//  observer - read
@Table({
  timestamps: true,
  tableName: "admin",
  freezeTableName: true,
  paranoid: true,
})
export class Admin extends Model {
  @Length({ msg: "Нэрний урт 3-50 урттай байх ёстой", min: 3, max: 50 })
  @Column({
    type: DataType.STRING,
    allowNull: false,
    validate: {
      notNull: {
        msg: "нэрийг заавал оруулна уу",
      },
    },
  })
  name!: string;

  @Unique({
    name: "email",
    msg: "Ийм имэйл аль хэдийн бүртгэгдсэн байна! Өөр имэйлээр бүртгүүлнэ үү",
  })
  @Is(emailRegex)
  @Column({
    type: DataType.STRING(255),
    allowNull: false,
    validate: {
      notNull: {
        msg: "имейлийг заавал оруулна уу",
      },
    },
  })
  email!: string;

  @Column({
    type: DataType.STRING(255),
    allowNull: false,
    validate: {
      notNull: {
        msg: "нууц үгийг заавал оруулна уу",
      },
    },
  })
  password!: string;

  @Column({
    type: DataType.ENUM({ values: Roles }),
    allowNull: false,
    defaultValue: "editor",
    validate: {
      isIn: {
        args: [Roles],
        msg: `Роль нь зөвхөн дараах байж болно: ${Roles.join(", ")}`,
      },
    },
  })
  role!: string;

  @DeletedAt
  deletionDate!: Date;

  @HasMany(() => Notification)
  notifications!: Notification[];

  @BeforeCreate
  static async hashPassword(instance: Admin) {
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(instance.password, saltRounds);
    instance.password = hashedPassword;
  }
}
