const express =require('express');
const fs=require('fs'); 
const { listen } = require('node:quic');
const app=express();

const PORT=3000;

function readHTML(filePath){{

    try{
        return fs.readFileSync(filePath,'utf-8');
    } catch(err){
        console.error('Error reading file:',err);
        return 'Error loading page';
    }
}}

app.get('/',(req,res)=>res.json({message:'Welcome to the homepage'}));

app.get('/contact',(req,res)=>res.send(readHTML('contact.html')));

listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
});