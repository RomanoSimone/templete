const express= require("express")
const app = express()
const port = 1345

app.use(express.static(__dirname))

const sqlitre3 = require("sqlite3")
const db = new sqlitre3.Database(__dirname + "/db.db")



app.listen(port,() => {
    console.log("il server è in ascolto sulla porta:",port)
})

app.get("/crea",(req,res)=>{
    db.serialize(() => {
        db.run(`CREATE TABLE user(
            ID INT PRIMARY KEY,
            nome VARCHAR(20),
            cognome VARCHAR(20)
            )
            `)

        db.run(`INSERT INTO user
            VALUES
            (1,"simone","romano"),
            (2,"antonio","sgro")
            `)
        res.status(200).send("OK")
    })
})