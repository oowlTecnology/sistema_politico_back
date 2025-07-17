const { login } = require('../services/authService');

async function postLogin(req, res) {
  const { cedula, password } = req.body;
  if (!cedula || !password) return res.status(400).json({ error: 'Cédula y contraseña requeridas' });
  try {
    const result = await login(cedula, password);
    res.json(result);
  } catch (err) {
    res.status(401).json({ error: err.message });
  }
}

module.exports = { postLogin }; 