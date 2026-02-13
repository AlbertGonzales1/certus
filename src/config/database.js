const mysql2 = require('mysql2');

const pool = mysql2.createPool({
    host: 'trabajo-2.ck1sg0u8i9zf.us-east-1.rds.amazonaws.com',
    user: 'admin',
    password: 'Alberto12345',
    database: 'pacientes',
    port: 3306,
    ssl: 'Amazon RDS',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

console.log('✅ AWS RDS Pool creado');

// Exportar POOL directamente
module.exports = pool.promise(); // Promise version para async/await


