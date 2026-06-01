import express from 'express' //configurar o "type": "module" em package.json
import path from 'node:path'
import { fileURLToPath } from 'node:url'


const app = express()
const PORTA = '3000'

// __dirname para Es modules
const __filename = fileURLToPath(import.meta.url)
const __dirname =path.dirname(__filename)
console.log('conteudo do dirname', __dirname);

// Definição do diretorio de "template" como repositorio de view
const baseDir = path.join(__dirname, 'templates')
console.log('Diretorio base de views' , baseDir);

app.get('/',(rec,res)=>res.sendFile(path.join(baseDir,'index.html')))
app.get('/Cadastrar',(rec,res)=>res.sendFile(path.join(baseDir,'cadastrar.html')))

app.use((req,res)=>res.sendFile(path.join(baseDir,'pg404.html')))


//inicia o serviço http
app.listen(PORTA,()=> console.log(`Servidor rodando em http://localhost:${PORTA}`));