const express = require('express')
const bankService = require('./bankService')
const app = express()

app.use(express.json())

app.post('/transfer', (req, res) => {
    try {
        const { senderId, receiverId, amount } = req.body

        // Verifica campos obrigatórios
        if (senderId === undefined || receiverId === undefined || amount === undefined) {
            return res.status(400).json({ error: "Dados incompletos" })
        }

        // Verifica as tipagens dos campos
        if (typeof senderId !== "number" || typeof receiverId !== "number" || typeof amount !== "number") {
            return res.status(400).json({ error: "Campos devem ser numéricos" })
        }

        const result = bankService.transfer(senderId, receiverId, amount)

        return res.status(200).json(result)

    } catch (error) {
        return res.status(400).json({ error: error.message })
    }
});

module.exports = app
