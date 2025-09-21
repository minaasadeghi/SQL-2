import { Sequelize } from "sequelize";
export const db = new Sequelize(process.env.MYSQL_URI,{
    dialect:"mysql",
    logging:false,
});

try {
    await db.authenticate();
    console.log("connection has been established successfully");
} catch (error) {
    console.log("Unable to connect to the database:", error)
}