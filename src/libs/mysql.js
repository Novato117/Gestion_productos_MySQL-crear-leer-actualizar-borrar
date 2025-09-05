import { mysql } from 'serverless-mysql'


export const conn = require('serverless-mysql')({
    config: {
        host: 'localhost',
        user: 'root',
        password: 'novato',
        port: 3306,
        database: 'nextjs_mysql_crud'
    }
})