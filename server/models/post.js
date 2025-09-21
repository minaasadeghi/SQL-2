import { DataTypes } from "sequelize";
import { db } from "./connection.js";

export const Post = db.define("post",{
    userId: {
        type: DataTypes.UUID,
        allowNull: false
    },
    title:{
        type:DataTypes.STRING,
        allowNull:false
    },
    content:{
        type:DataTypes.TEXT,
        allowNull:false
    }
})