import "dotenv/config";
import express from "express";
import {db} from "./models/connection.js";
import "./models/user.js";
import postRoutes from "./routes/postRoutes.js";
import userRoutes from "./routes/userRoutes.js";

const app = express();
const port = process.env.PORT||3000;

app.use(express.json());

app.use("/api/posts",postRoutes);
app.use("/api/users", userRoutes);


try{
  await db.sync({force:true})
  console.log("Database sync successfully")
}catch(error){
  console.error("Unable to sync the database:",error)
}

try{
app.listen(port,()=>{
  console.log(`server is running on port ${port}`)
});
}catch(error){
    console.error("Unable to synchronize the database:", error);
}
