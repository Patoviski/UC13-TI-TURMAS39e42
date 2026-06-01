const express = require("express")
const app=express()
const PORTA ='3000'
//rota raiz
app.get('/',(req,res)=>res.send('<h1>Olá Mundo </h1>'))
//Inicia o serviço HTTP
app.listen(PORTA,()=>console.log(`Serividor rodando em http://localhost:${PORTA}`))