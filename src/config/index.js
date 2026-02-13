const app = require('../app');
const pool = require('./database');

const main = () => {
  console.log('🔄 Iniciando servidor...');
  
  // Crear tabla automáticamente (UNA SOLA VEZ)
  pool.query(`
    CREATE TABLE IF NOT EXISTS User (
      id INT AUTO_INCREMENT PRIMARY KEY,
      nombapellido VARCHAR(100) NOT NULL,
      dni VARCHAR(20) NOT NULL UNIQUE,
      telefono VARCHAR(20),
      direccion VARCHAR(255),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `).then(() => {
    console.log('✅ Tabla User lista');
  }).catch(err => {
    console.error('❌ Error tabla:', err.message);
  });

  // Iniciar servidor
  app.listen(3000, () => {
    console.log('🚀 Servidor escuchando puerto 3000');
  });
};

main();
