const express = require('express'); 
const app = express(); 
const crypto = require('crypto');
const links = [
    {
        code: "abc123",
        url: "https://example.com" 
    }
]; 


const url = "https://example2.com"; 
makeCode(url)
console.log(links)



function makeCode(url){
    while(true){
    const code = crypto.randomBytes(3).toString('hex')
    console.log(code)
    const checkDuplicate = links.find((duplicate) => duplicate.code == code); 
    if(checkDuplicate === undefined){
        links.push({code: code, url: url})
        return code; 
    }
    }
}   

app.get("/", (req, res) => {
    res.json("Server listening on port 3000")
})

app.listen(3000, () => {
    console.log("Server is listening")
})

