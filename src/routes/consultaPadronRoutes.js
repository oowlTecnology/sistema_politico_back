const express = require('express');
const { getConsultaPadron } = require('../controllers/consultaPadronController');
const { getConsultaPadronPorCedula } = require('../controllers/consultaPadronController');
const router = express.Router();

router.get('/', getConsultaPadron);
router.get('/:cedula', getConsultaPadronPorCedula);

module.exports = router; 