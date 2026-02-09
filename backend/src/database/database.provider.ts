import 'dotenv/config'
import { Pool } from 'pg'

const ReqEnvVars= [
    "POSTGRES_HOST",
    "POSTGRES_PORT",
    "POSTGRES_DATABASE",
    "POSTGRES_USER",
    "POSTGRES_PASSWORD"
]

const missingEnvVars= ReqEnvVars.filter((envvar)=> !process.env[envvar])

if(missingEnvVars.length > 0){
    console.log(`missing required env files :${missingEnvVars}`);
    process.exit(1)
}

export const DatabaseProvider= {
    provide: 'PG_POOL',
    useFactory: async ()=> {
        const pool = new Pool({
            host: process.env.POSTGRES_HOST,
            user: process.env.POSTGRES_USER,
            port: Number(process.env.POSTGRES_PORT),
            database: process.env.POSTGRES_DATABASE,
            password: process.env.POSTGRES_PASSWORD
        })
        await pool.query('SELECT 1');
        return pool;
    }
}