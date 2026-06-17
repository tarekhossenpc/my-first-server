const express = require('express')
const app = express()
const port = 4000
app.get('/',(req,res) =>{
    res.send('This is my first ever server')


})
app.get('/data',(req,res)=>{
    res.send('Some data loading soon')
})
app.listen(port,()=>{
    console.log(`My first server running port  ${port}`)
})