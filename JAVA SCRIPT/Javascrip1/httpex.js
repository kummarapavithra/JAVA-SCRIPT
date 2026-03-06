const http=require('http');

const server=http.createServer((req,res)=>{
    if(req.url==='/'){
        res.writeHead(200,{'Content-Type':'text/html'});
        res.write('Welcome to the homepage');
    }
    else if(req.url==='/about'){
        res.writeHead(200,{'Content-Type':'text/html'});
        res.write('Welcome to the about page');
    }
    res.end();
});

server.listen(3001,()=>{
    console.log('Server is running on port 3000');
});