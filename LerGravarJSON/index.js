import express from 'express' //configurar o "type": "module" em package.json
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { lerJSON, salvarJSON } from './rwjson.js'

const arquivo ='./cadastro.json'
const app = express()
const PORTA = '3000'

// __dirname para Es modules
const __filename = fileURLToPath(import.meta.url)
const __dirname =path.dirname(__filename)
console.log('conteudo do dirname', __dirname);

// Definição do diretorio de "template" como repositorio de view
const baseDir = path.join(__dirname, 'templates')
console.log('Diretorio base de views' , baseDir);

app.use(express.urlencoded({extended: true}))
app.use(express.json())

//rota renderizando arquivos
app.get('/', (req, res) =>res.sendFile(path.join(baseDir,'index.html')))
app.get('/cadastrar', (req, res) =>res.sendFile(path.join(baseDir,'cadastrar.html')))
app.get('/sobre', (req, res) =>res.sendFile(path.join(baseDir,'sobre.html')))

app.post('/cadastrar', async (req, res)=>{
    console.log(req.body)
    try {
        const novoDado = req.body
        const dados = await lerJSON(arquivo);
        dados.push(novoDado)
        await salvarJSON(dados,arquivo);
        res.json(novoDado)
    } catch (er) {
        res.json({erro: 'Erro ao salvar dados', er});
    }
})
app.get('/registros', async (req, res) =>{
    try {
        res.json(dados);
    } catch (error) {
        res.json({erro: 'Erro ao ler dados'})
    }
})

//medware para carregar página de erro
app.use((req,res)=> res.sendFile(path.join(baseDir, 'pg404.html')))

//inicia o serviço http
app.listen(PORTA,()=> console.log(`Servidor rodando em http://localhost:${PORTA}`));