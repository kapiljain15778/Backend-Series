import connectDB from "./db/index.js";
import dotenv from "dotenv";
import {app} from './app.js'

dotenv.config({
  path:'./env'
})
// By default, dotenv looks for a file named .env in your project root. Here, you're specifying a custom path: './env'.This means dotenv will try to read environment variables from a file literally named env in the current directory.


connectDB()
.then(() => {
  app.listen(process.env.PORT||3000, () => {
    console.log(`Server is running at port : ${process.env.PORT}`);
  })
})
.catch((err)=>{
  console.log("MONGO Db connection failed!!!", err);
})