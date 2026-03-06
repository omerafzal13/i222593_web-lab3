const express = require("express")
const app = express()

const students=[
{ id:1, name:"Ali", semester:5 },
{ id:2, name:"Omer", semester:6 },
{ id:3, name:"Mustafa", semester:4 }
]

app.get("/students",(req,res)=>{

const name=req.query.name

if(!name){
return res.json(students)
}

const result=students.filter(s=>s.name.toLowerCase()==name.toLowerCase())

if(result.length==0){
res.send("No student found")
}else{
res.json(result)
}

})

app.listen(3000)