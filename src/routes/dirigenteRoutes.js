const express = require('express');
const { postRegistrarDirigente } = require('../controllers/dirigenteController');
const router = express.Router();

router.post('/', postRegistrarDirigente);
 
module.exports = router; 