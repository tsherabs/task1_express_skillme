const express = require('express'); 
const app = express(); 
const crypto = require('crypto');
const { time } = require('console');
const links = [
]; 

const timestamp = Date.now()
const date = new Date(timestamp)

app.use(express.json()); 

function makeCode(url){
    while(true){
    const code = crypto.randomBytes(3).toString('hex')
    console.log(code)
    const checkDuplicate = links.find((duplicate) => duplicate.code == code); 
    if(checkDuplicate === undefined){
        links.push({code: code, url: url.url, createdAt: date.toString()})
        return code; 
    }
    }
}   

app.get("/api/links", (req, res) => {
    res.json(links)
})

app.post("/api/links", (req, res) => {
    const url = req.body
    const result = makeCode(url)
    console.log(links)
    res.status(201).json({"message": `Your code is ${result}`})
}); 

app.get("/:code", (req, res) => {
   const result = links.find(url => url.code == req.params.code)
   if(result === undefined){
    res.status(404).json({"message": "URL not found for that code"})
   }else{
        res.redirect(302, result.url)    
    }
}); 


app.get("/", (req, res) => {
    res.json("Server listening on port 3000")
})

app.listen(3000, () => {
    console.log("Server is listening")
})


