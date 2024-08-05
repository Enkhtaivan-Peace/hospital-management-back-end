'use strict';
import { Model } from 'sequelize'

interface IProject {
  id: number,
  title: string,
  status: string
}
module.exports = (sequelize:any, DataTypes:any) => {
  class Project extends Model<IProject> implements IProject {
    id: number;
    title: string;
    status: string;
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models:any) {
      // define association here
    }
  }
  Project.init({
    id: DataTypes.NUMBER,
    title: DataTypes.STRING,
    status: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'Project',
  });
  return Project;
};