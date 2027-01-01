const express = require('express'); 
const app = express(); 
const crypto = require('crypto');
const links = [
]; 

app.use(express.json()); 

function makeCode(url){
    while(true){
    const code = crypto.randomBytes(3).toString('hex')
    console.log(code)
    const checkDuplicate = links.find((duplicate) => duplicate.code == code); 
    if(checkDuplicate === undefined){
        links.push({code: code, url: url.url})
        return code; 
    }
    }
}   


app.post("/shorten", (req, res) => {
    const url = req.body
    const result = makeCode(url)
    console.log(links)
    res.json({"message": `Your code is ${result}`})
}); 

app.get("/", (req, res) => {
    res.json("Server listening on port 3000")
})

app.listen(3000, () => {
    console.log("Server is listening")
})


