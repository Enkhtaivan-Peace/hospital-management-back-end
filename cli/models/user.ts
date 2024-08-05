'use strict';

interface IUser {
  id:number;
  name:string;
  email:string;
  password:string;
}
const {
  Model
} = require('sequelize');
module.exports = (sequelize:any, DataTypes:any) => {
  class User extends Model<IUser> implements IUser {
    id!: number;
    name!: string;
    email!: string;
    password!: string;
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models:any) {
      // define association here
    }
  }
  User.init({
    id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, allowNull: false, primaryKey: true },
    name: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'User',
  });
  return User;
};