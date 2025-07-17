const express = require('express');
const { getCountCeduladosPorProvincia, getPorcentajePorSexo } = require('../controllers/dashboardController');
const router = express.Router();

router.get('/count-cedulados-provincia', getCountCeduladosPorProvincia);
router.get('/porcentaje-sexo', getPorcentajePorSexo);

module.exports = router; 