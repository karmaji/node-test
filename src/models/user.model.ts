import type { DataType, Optional } from "sequelize";
import {  Model } from "sequelize";

import { sequelize } from "../config/db.js";

interface UserAttributes {
    id?: number;
    email: string;
    password: string;
}

interface UserModel extends Model<UserAttributes>, UserAttributes {}

export class User extends Model<UserModel, UserAttributes> implements UserAttributes {
    public id!: number;
    public email!: string;
    public password!: string;   
};

User.init({
    id: {
        type: DataType.INTEGER.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
    },
    email: {
        type: DataType.STRING,
        allowNull: false,
        unique: true,
    },
    password: {
        type: DataType.STRING,
        allowNull: false,
    }
}, {sequelize, modelName: 'User'}); 
