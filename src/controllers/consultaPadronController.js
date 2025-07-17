const { consultaPadronCompleto } = require('../services/consultaPadronService');
const { consultaPadronPorCedula } = require('../services/consultaPadronService');

async function getConsultaPadron(req, res) {
  try {
    const resultado = await consultaPadronCompleto();
    res.json(resultado);
  } catch (err) {
    res.status(500).json({ error: 'Error interno', detalle: err.message });
  }
}

async function getConsultaPadronPorCedula(req, res) {
  const { cedula } = req.params;
  if (!cedula) return res.status(400).json({ error: 'Cédula requerida' });
  try {
    const resultado = await consultaPadronPorCedula(cedula);
    if (!resultado) return res.status(404).json({ error: 'No encontrado' });
    res.json(resultado);
  } catch (err) {
    res.status(500).json({ error: 'Error interno', detalle: err.message });
  }
}

module.exports = { getConsultaPadron };
module.exports.getConsultaPadronPorCedula = getConsultaPadronPorCedula; 