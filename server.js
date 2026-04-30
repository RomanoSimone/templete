const express = require("express")
const app = express()
const port = 3333

const sqlite3 = require("sqlite3")
const db = new sqlite3.Database(__dirname + "/db.db")

const nunjucks = require("nunjucks")

nunjucks.configure("templates", {
    autoescape: true,
    express: app}
)

app.use(express.static(__dirname))

app.listen(port,()=>{
    console.log("il server è in  ascolto sulla porta",port)
})

app.get("/",(req,res) => {
    let items = {title: "pagina web"}


    let sql = `select * from user`
    let params = []
    db.all(sql,params,(err,rows) => {
        res.render("index.html",{"items": items,"rows": rows})
    })
})