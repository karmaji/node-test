import type { DataType, Optional } from "sequelize";
import {  Model } from "sequelize";

import { sequelize } from "../config/db.js";

interface ResourceAttributes {
    id?: number;
    email: string;
    password: string;
}

interface ResourceModel extends Model<ResourceAttributes>, ResourceAttributes {}

export class Resource extends Model<ResourceModel, ResourceAttributes> implements ResourceAttributes {
    public id!: number;
    public email!: string;
    public password!: string;   
};

Resource.init({
    id: {
        type: DataType.INTEGER.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
    },
    name: {
        type: DataType.STRING,
        allowNull: false,
    },
    description: {
        type: DataType.TEXT,
        allowNull: true,    
    }
}, {sequelize, modelName: 'Resource'}); 
