const express = require('express');
const router = express.Router();
const filtrosController = require('../controllers/filtrosController');

router.get('/provincias', filtrosController.getProvincias);
router.get('/municipios/:provinciaId', filtrosController.getMunicipiosPorProvincia);
router.get('/circunscripciones/:provinciaId', filtrosController.getCircunscripcionesPorProvincia);
router.get('/recintos/:circunscripcionId', filtrosController.getRecintosPorCircunscripcion);
router.get('/colegios/:recintoId', filtrosController.getColegiosPorRecinto);
router.get('/ciudadseccion/:municipioId', filtrosController.getCiudadSeccionPorMunicipio);
router.get('/sectorparaje/:ciudadSeccionId', filtrosController.getSectorParajePorCiudadSeccion);
router.get('/sexos', filtrosController.getSexos);
router.get('/ocupaciones', filtrosController.getOcupaciones);
router.get('/anios', filtrosController.getAnios);
// Ruta para obtener cedulados filtrados y paginados
router.get('/cedulados-filtrados', filtrosController.getCeduladosFiltrados);

module.exports = router;