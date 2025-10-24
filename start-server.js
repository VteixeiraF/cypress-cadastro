const express = require('express')
const path = require('path')
const app = express()
// Use porta 3500 por padrão para evitar conflitos com outras ferramentas
const port = process.env.PORT || 3500

app.use(express.static(path.join(__dirname, 'site')))

// garantir que /register sirva o arquivo correto
app.get('/register', (req, res) => {
  res.sendFile(path.join(__dirname, 'site', 'register.html'))
})

app.listen(port, () => {
  console.log(`Servidor estático rodando em http://localhost:${port}`)
})
