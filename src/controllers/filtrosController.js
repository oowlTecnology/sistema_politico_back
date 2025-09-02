// Endpoint para obtener cedulados filtrados y paginados
exports.getCeduladosFiltrados = async (req, res) => {
  try {
    // Recibe filtros y paginación por query params
    const filtros = {
      provincia: req.query.provincia,
      municipio: req.query.municipio,
      circunscripcion: req.query.circunscripcion,
      distrito: req.query.distrito,
      sector: req.query.sector,
      paraje: req.query.paraje,
      recinto: req.query.recinto,
      colegio: req.query.colegio,
      sexo: req.query.sexo,
      ocupacion: req.query.ocupacion,
      anios: req.query.anios
    };
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const result = await filtrosService.getCeduladosFiltrados(filtros, page, limit);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener cedulados filtrados', detalle: err.message });
  }
};
const filtrosService = require('../services/filtrosService');

exports.getProvincias = async (req, res) => {
  try {
    const provincias = await filtrosService.getProvincias();
    res.json(provincias);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener provincias', detalle: err.message });
  }
};

exports.getMunicipiosPorProvincia = async (req, res) => {
  try {
    const { provinciaId } = req.params;
    const municipios = await filtrosService.getMunicipiosPorProvincia(provinciaId);
    res.json(municipios);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener municipios', detalle: err.message });
  }
};

exports.getCircunscripcionesPorProvincia = async (req, res) => {
  try {
    const { provinciaId } = req.params;
    const circunscripciones = await filtrosService.getCircunscripcionesPorProvincia(provinciaId);
    res.json(circunscripciones);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener circunscripciones', detalle: err.message });
  }
};

exports.getRecintosPorCircunscripcion = async (req, res) => {
  try {
    const { circunscripcionId } = req.params;
    const recintos = await filtrosService.getRecintosPorCircunscripcion(circunscripcionId);
    res.json(recintos);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener recintos', detalle: err.message });
  }
};

exports.getColegiosPorRecinto = async (req, res) => {
  try {
    const { recintoId } = req.params;
    const colegios = await filtrosService.getColegiosPorRecinto(recintoId);
    res.json(colegios);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener colegios', detalle: err.message });
  }
};

exports.getCiudadSeccionPorMunicipio = async (req, res) => {
  try {
    const { municipioId } = req.params;
    const ciudadSeccion = await filtrosService.getCiudadSeccionPorMunicipio(municipioId);
    res.json(ciudadSeccion);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener ciudad/sección', detalle: err.message });
  }
};

exports.getSectorParajePorCiudadSeccion = async (req, res) => {
  try {
    const { ciudadSeccionId } = req.params;
    const sectorParaje = await filtrosService.getSectorParajePorCiudadSeccion(ciudadSeccionId);
    res.json(sectorParaje);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener sector/paraje', detalle: err.message });
  }
};

exports.getSexos = async (req, res) => {
  try {
    const sexos = await filtrosService.getSexos();
    res.json(sexos);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener sexos', detalle: err.message });
  }
};

exports.getOcupaciones = async (req, res) => {
  try {
    const ocupaciones = await filtrosService.getOcupaciones();
    res.json(ocupaciones);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener ocupaciones', detalle: err.message });
  }
};

exports.getAnios = async (req, res) => {
  try {
    const anios = await filtrosService.getAnios();
    res.json(anios);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener años', detalle: err.message });
  }
}; 