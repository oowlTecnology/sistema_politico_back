const dashboardService = require('../services/dashboardService');

async function getCountCeduladosPorProvincia(req, res) {
  const { idProvincia } = req.query;
  if (!idProvincia) return res.status(400).json({ error: 'idProvincia requerido' });
  try {
    const count = await dashboardService.countCeduladosPorProvincia(idProvincia);
    res.json({ count });
  } catch (err) {
    res.status(500).json({ error: 'Error interno', detalle: err.message });
  }
}

async function getPorcentajePorSexo(req, res) {
  try {
    const porcentajes = await dashboardService.porcentajePorSexo();
    res.json(porcentajes);
  } catch (err) {
    res.status(500).json({ error: 'Error interno', detalle: err.message });
  }
}

module.exports = {
  getCountCeduladosPorProvincia,
  getPorcentajePorSexo,
}; 