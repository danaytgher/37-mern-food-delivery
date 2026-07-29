
import dotev from "dotenv"
import connectDB from "./config/mongoDB.js"
import app from "./app.js"

dotev.config()

//MOngoDb connection
connectDB()

//Start the server 

const PORT = 5004
app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`)
})