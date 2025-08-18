import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';

export interface AddressAttributes {
  id?: number;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export type AddressPk = "id";
export type AddressId = Address[AddressPk];
export type AddressOptionalAttributes = "id" | "createdAt" | "updatedAt";
export type AddressCreationAttributes = Optional<AddressAttributes, AddressOptionalAttributes>;

export class Address extends Model<AddressAttributes, AddressCreationAttributes> implements AddressAttributes {
  id?: number;
  street!: string;
  city!: string;
  state!: string;
  zipCode!: string;
  createdAt?: Date;
  updatedAt?: Date;

  static initModel(sequelize: Sequelize.Sequelize): typeof Address {
    return Address.init({
      id: {
        autoIncrement: true,
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true
      },
      street: {
        type: DataTypes.STRING(100),
        allowNull: false
      },
      city: {
        type: DataTypes.STRING(100),
        allowNull: false
      },
      state: {
        type: DataTypes.STRING(100),
        allowNull: false
      },
      zipCode: {
        type: DataTypes.STRING(50),
        allowNull: false
      }
    }, {
      sequelize,
      tableName: 'address',
      timestamps: true 
    });
  }

  static associate(models: any) {
    Address.belongsTo(models.User, { foreignKey: "userId", as: "user" });
    models.User.hasOne(Address, { foreignKey: "userId", as: "address" });
  }
}

export default Address;
