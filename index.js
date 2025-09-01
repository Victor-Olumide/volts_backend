const express = require('express')

const app = express()

const PORT = 8080

//Middleware(let us handle json request body)
app.use(express.json())

//Routing
app.get('/',(req,res) => {res.send('Hello World!')})

//Start server
app.listen(PORT,() => {})
