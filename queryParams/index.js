import express from 'express' //configurar o "type": "module" em package.json
const app = express()



const PORTA = '3000'

//Rota raiz
app.get('/',(req, res)=>res.send(`<h1>Olá mundo</h1>`))

//Rota Bem Vindo
app.get(['/Bemvindo',], (req, res)=>{ // parametro opicionais
    let{ nome } = req.query
    let mensagem = nome? `<p>Olá ${nome} Seja bem vindo(a).</p> `: `
    <form action="/Bemvindo", > 
        <label>Nome</label> 
        <input type="text" name = "nome"/>
        <input type="submit"/>
    </form>
    
    
    
    `
    res.send(mensagem)
})

//inicia o serviço http
app.listen(PORTA,()=> console.log(`Servidor rodando em http://localhost:${PORTA}`));