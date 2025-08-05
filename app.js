const fs =require ('fs');
const port = 3000;
const http = require('http')

function resHendler(req,res){
    let fileName=''
    switch(req.url){
        case'/':
        fileName='./view/home.html'
        break;

        case'/about':
        fileName='./view/about.html'
        break;

        default:
            fileName='./view/404.html'
            break;
    }

    fs.readFile(fileName,(err,data)=>{
        if(err){
            console.log('error is :',err);
            return false
        }
        res.end(data)
    })

}

const server = http.createServer(resHendler);

server.listen(port,(err)=>{
    if(err){
        console.log(err);
        return false
    }
    console.log('server running at ${port}')
}
)