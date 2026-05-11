import {AppDataSource} from "./database/AppDataSource"
import app from './app'


AppDataSource.initialize().then(()=>{
     console.log("Banco de dados conectado")
     app.listen(3000, () => console.log("Servidor rodando"))
}).catch(e => console.log(e))
