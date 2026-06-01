import express  from "express"
const app=express()
const PORTA ='3001'
//rota raiz
app.get('/',(req,res)=>res.send('<h1>Olá Mundo </h1>'))
app.get(`/bemvindo/:nome`, (req,res)=>{
                          let{nome}=req.params
                          res.send(`<p>Olá ${nome}seja bem vindo!!!</p>`)
})
//Inicia o serviço HTTP
app.listen(PORTA,()=>console.log(`Serividor rodando em http://localhost:${PORTA}`))
