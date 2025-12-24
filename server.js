const http =require("http")
const fs =require("fs")
/*fs.writeFile("welcome.txt" ,"hello node", function(err){
    if (err) {
        return console.log(err); 
    }


})*/
fs.readFile("welcome.txt",function(err,data){
    if (err) {
        return console.error(err);
        
    }
    console.log(data.toString())})

http.createServer(function(req, res){
    res.writeHead(200,{"content-Type": "html"});
    res.end("<ch1>hello node</h1>")
}).listen(3000)
console.log("Server running");
