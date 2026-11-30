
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

// LISTAR MÚSICAS
app.get("/", (request, response) => {
    const comandoSelect = "SELECT * FROM musicas_sarav02MB"

    sql.query(comandoSelect, (error, data) => {
        if (error) {
            console.log(error)
            return response.status(500).json({ erro: "Erro ao buscar músicas" })
        }

        response.json(data)
    })
})

// CADASTRAR MÚSICA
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

// APAGAR MÚSICA
app.delete("/apagar/:id", (request, response) => {
    const { id } = request.params

    const comandoDelete = "DELETE FROM musicas_sarav02MB WHERE id = ?"

    sql.query(comandoDelete, [id], (error, data) => {
        if (error) {
            console.log(error)
            return response.status(500).json({
                mensagem: "Erro ao apagar música"
            })
        }

        if (data.affectedRows === 0) {
            return response.status(404).json({
                mensagem: "Música não encontrada"
            })
        }

        console.log("Resultado:", data.affectedRows)

        response.json({
            mensagem: "Música apagada com sucesso!"
        })
    })
})

// BUSCAR MÚSICA PELO ID
app.get("/musica/:id", (request, response) => {
    const { id } = request.params

    const comandoSelect = "SELECT * FROM musicas_sarav02MB WHERE id = ?"

    sql.query(comandoSelect, [id], (error, data) => {
        if (error) {
            console.log(error)
            return response.status(500).json({
                erro: "Erro ao buscar música"
            })
        }

        if (data.length === 0) {
            return response.status(404).json({
                erro: "Música não encontrada"
            })
        }

        response.json(data[0])
    })
})

// EDITAR MÚSICA
app.put("/editar/:id", (request, response) => {
    const { id } = request.params
    const { titulo, artista, genero, ano, duracao } = request.body

    const comandoUpdate = "UPDATE musicas_sarav02MB SET titulo = ?, artista = ?, genero = ?, ano = ?, duracao = ? WHERE id = ?"

    sql.query(comandoUpdate, [titulo, artista, genero, ano, duracao, id], (error, data) => {
        if (error) {
            console.log(error)
            return response.status(500).json({
                erro: "Erro ao editar música"
            })
        }

        if (data.affectedRows === 0) {
            return response.status(404).json({
                erro: "Música não encontrada ou nenhuma alteração realizada"
            })
        }

        response.json({
            mensagem: "Música alterada com sucesso!"
        })
    })
})

// INICIAR SERVIDOR
console.log("ROTAS DE EDIÇÃO CARREGADAS!")

app.listen(3000, () => {
    console.log("Servidor online")
})

export default app
