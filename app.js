import express from "express"
import router from "./usersR.js"

const app = express()
const port = 3002

app.use(express.json())

app.use("/users",router)






app.listen(port, ()=>{
    console.log(`server running on  http://localhost:${port}`);
    
})