const os=require('os');
const fs=require('fs');
// console.log(os.platform());
// console.log(os.arch());
// console.log(os.cpus());
// console.log(os.freemem());
// console.log(os.totalmem());


fs.readFile('names.txt','utf-8',(err,data)=>{
    if(err){
        console.log(err);
    } else {
        console.log(data);
    }
});

fs.writeFile('names.txt','Vinay',(err)=>{
    if(err){
        console.log(err); 
    } else {
        console.log('File written successfully');
    } });