import express from "express"
import cors from "cors"
import mysql2 from "mysql2"
import "dotenv/config"

const app = express()

app.use(express.json())
app.use(cors())


const sql = mysql2.createPool({
    host: process.env.HOST_BANCO,
    port: 3306,
    user: process.env.USUARIO_BANCO,
    password: process.env.SENHA_BANCO,
    database: process.env.NOME_BANCO
})

app.get("/", (request, response) => {
    const comandoSelect = "SELECT * FROM musicas_sarav02MB"

    sql.query(comandoSelect, (error, data) => {
        if (error) { 
            console.log(error)
            return response.status(500).json({ erro: "Erro ao buscar músicas"})
        }
        response.json(data)
    })
})

app.post("/cadastrar", (request, response) => {
    const { titulo, artista, genero, ano, duracao } = request.body

    const comandoInsert = "INSERT INTO musicas_sarav02MB(titulo, artista, genero, ano, duracao) VALUES (?, ?, ?, ?, ?)"

    sql.query(comandoInsert, [titulo, artista, genero, ano, duracao], (error) => {
        if (error) {
            console.log(error)
            return response.status(500).json({
                erro: "Erro ao cadastrar música"
            })
        }

        response.status(201).json({
            mensagem: "Música cadastrada com sucesso!"
        })
    })
})

app.delete("/apagar/:id", (request, response) => {
    const { id } = request.params

    const comandoDelete = "DELETE FROM musicas_sarav02MB WHERE id = ?"

    sql.query(comandoDelete, [id], (error, data) => {
        if (error) {
            console.log(error)
            return response.status(500).json({ mensagem: "Erro ao apagar música" })
        }

        console.log("Resultado:", data.affectedRows)

        response.json({ mensagem: "Música apagada com sucesso!" })
    })
})

    
app.listen(3000, () => (
    console.log("Servidor online")
))
export default app