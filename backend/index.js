const express = require('express')
const app = express()
const cors = require('cors')

const hostname = 'localhost'
const PORT = 3000
const conn = require('./db/conn')
const veiculoController = require('./controller/veiculo.controller')
// ---- Middleware ----------
app.use(express.urlencoded({extended: true}))
app.use(express.json())
app.use(cors())
// ---- Rotas --------------

app.post('/veiculo', veiculoController.cadastrar)
app.get('/veiculos', veiculoController.listar)

app.get('/', (req,res)=>{
    res.status(200).json({message: 'Aplicação Rodando!'})
})
// ----- Configurando o Server -----
conn.sync()
.then(()=>{
    app.listen(PORT, hostname, ()=>{
        console.log(`Servidor rodando em http://${hostname}:${PORT}`)
    })
})
.catch((err)=>{
    console.error('Erro de conexã com o Banco de dados!',err)
})