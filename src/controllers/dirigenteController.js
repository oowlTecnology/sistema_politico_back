const { registrarDirigente } = require('../services/dirigenteService');

async function postRegistrarDirigente(req, res) {
  try {
    const data = req.body;
    // Aquí deberías obtener la cédula del usuario autenticado y asignarla a data.CedulaUsuarioRegistro
    // data.CedulaUsuarioRegistro = req.user.cedula; // Ejemplo si usas JWT
    const dirigente = await registrarDirigente(data);
    res.status(201).json(dirigente);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

module.exports = { postRegistrarDirigente }; 