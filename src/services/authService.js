const { AppDataSource } = require('../config/data-source');
const Usuario = require('../entities/Usuario');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'supersecreto';

async function login(cedula, password) {
  const repo = AppDataSource.getRepository('Usuario');
  const usuario = await repo.findOne({ where: { cedula } });
  if (!usuario || !usuario.activo) throw new Error('Usuario o contraseña incorrectos');
  const valido = await bcrypt.compare(password, usuario.password);
  if (!valido) throw new Error('Usuario o contraseña incorrectos');
  // Generar JWT
  const token = jwt.sign({ cedula: usuario.cedula, rol: usuario.rol }, JWT_SECRET, { expiresIn: '8h' });
  return { token, usuario: { cedula: usuario.cedula, rol: usuario.rol } };
}

module.exports = { login }; 