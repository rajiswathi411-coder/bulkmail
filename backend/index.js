const express =require("express")
const cors = require("cors")
const nodemailer = require("nodemailer")
const mongoose = require("mongoose")
const app = express()
app.use(cors())
app.use(express.json())
mongoose.connect("mongodb+srv://raji:2Aw1dVSiUlXHxeQP@cluster0.d1igmys.mongodb.net/passkey?retryWrites=true&w=majority").then(function(){
    console.log("Connected to DB")
}).catch(function(){console.log("Failed to connect")})

const credential = mongoose.model("credential",{},"bulkmail")


app.post("/sendemail",(req,res)=>{
    let msg = req.body.msg
    let emailList=req.body.emailList

credential.find().then(function(data){
    const transporter = nodemailer.createTransport({
    service:"gmail",
    auth: {
        user: data[0].toJSON().user,
        pass: data[0].toJSON().pass,
    },  
})

 new Promise(async function(resolve,reject){
    try{
 for(let i=0;i<emailList.length;i++)
    {
          await  transporter.sendMail(
    {
        from:"rajiswathi411@gmail.com",
        to:emailList[i],
        subject:"A message from Bulk Mail App",
        text:msg
    }
)  
   console.log("Email sent to:"+emailList[i])


}
resolve("Success")
    }
    catch(error)
    {
    reject("Failed")
    }
    }).then(function(){
        res.send(true)
    }).catch(function(){
        res.send(false)
    })
   
 
}).catch(function(error){
    console.log(error)
})



   
})


app.listen(5000,()=>{
    console.log("Server Started......")
})