import { neon } from "@neondatabase/serverless"
import "dotenv/config"

const sql = neon(process.env.DATABASE_URL)

async function testConnection(){
    try{
        const result = await sql`SELECT 1 AS ok`;
        console.log(" Conexion exitosa a neon!");
    } catch (error){
        console.error("error al conectar a la base de datos", error.message)
    }
}

testConnection()