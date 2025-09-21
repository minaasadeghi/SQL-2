// name String
// email string
import { DataTypes } from "sequelize";
import {db} from "./connection.js";
import { Post } from "./post.js";

User.hasMany(Post);
Post.belongsTo(User);

export const User = db.define("user",{
    id: {
     type: DataTypes.UUID,
     defaultValue: DataTypes.UUIDV4,
     primaryKey: true
},
   name :{
    type:DataTypes.STRING,
    allowNull: false
   } ,
   email :{
    type: DataTypes.STRING,
    validate:{
        isEmail:true,
    }
},
})
