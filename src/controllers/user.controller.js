const pool = require('../config/database');

const readUser = async (req, res) => {
  try {
    const { id } = req.params;
    console.log('🔍 GET ID:', id);
    
    const [rows] = await pool.query('SELECT * FROM User WHERE id = ?', [id]);
    
    if (rows.length > 0) {
      console.log('✅ Usuario encontrado:', rows[0]);
      res.json(rows[0]);
    } else {
      res.json({ message: 'Usuario no encontrado' });
    }
  } catch (err) {
    console.error('❌ GET Error:', err.message);
    res.status(500).json({ message: 'Error al conectar con el servidor' });
  }
};

const createUser = async (req, res) => {
  try {
    console.log('📥 POST datos:', req.body);
    const { nombapellido, dni, telefono, direccion } = req.body;
    
    const [result] = await pool.query(
      'INSERT INTO User (nombapellido, dni, telefono, direccion) VALUES (?, ?, ?, ?)',
      [nombapellido, dni, telefono, direccion]
    );
    
    console.log('✅ Usuario creado ID:', result.insertId);
    res.json({ message: `Usuario creado ID: ${result.insertId}` });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      console.log('⚠️ DNI ya existe:', req.body.dni);
      res.status(409).json({ message: `DNI ${req.body.dni} ya está registrado` });
    } else {
      console.error('❌ POST Error:', err.message);
      res.status(500).json({ message: 'Error del servidor' });
    }
  }
};

const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombapellido, dni, telefono, direccion } = req.body;
    
    const [result] = await pool.query(
      'UPDATE User SET nombapellido=?, dni=?, telefono=?, direccion=? WHERE id=?',
      [nombapellido, dni, telefono, direccion, id]
    );
    
    if (result.affectedRows > 0) {
      res.json({ message: 'Usuario actualizado' });
    } else {
      res.json({ message: 'Usuario no encontrado' });
    }
  } catch (err) {
    console.error('❌ PUT Error:', err.message);
    res.status(500).json({ message: 'Error al actualizar' });
  }
};

const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    
    const [result] = await pool.query('DELETE FROM User WHERE id=?', [id]);
    
    if (result.affectedRows > 0) {
      res.json({ message: 'Usuario eliminado' });
    } else {
      res.json({ message: 'Usuario no encontrado' });
    }
  } catch (err) {
    console.error('❌ DELETE Error:', err.message);
    res.status(500).json({ message: 'Error al eliminar' });
  }
};

module.exports = {
  createUser,
  readUser,
  updateUser,
  deleteUser,
};
