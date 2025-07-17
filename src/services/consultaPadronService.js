const { AppDataSource } = require('../config/data-source');
const Cedulados = require('../entities/Cedulados');
const FotosPRMJce = require('../entities/FotosPRMJce');

async function consultaPadronCompleto() {
  const ceduladosRepo = AppDataSource.getRepository('Cedulados');
  const fotosRepo = AppDataSource.getRepository('FotosPRMJce');

  const padron = await ceduladosRepo.find();
  const fotos = await fotosRepo.find();
  const fotosMap = new Map(fotos.map(f => [f.Cedula, f.Imagen]));

  return padron.map(persona => ({
    ...persona,
    foto: fotosMap.has(persona.cedula) && fotosMap.get(persona.cedula)
      ? Buffer.from(fotosMap.get(persona.cedula)).toString('base64')
      : null
  }));
}

async function consultaPadronPorCedula(cedula) {
  const ceduladosRepo = AppDataSource.getRepository('Cedulados');
  const fotosRepo = AppDataSource.getRepository('FotosPRMJce');

  const persona = await ceduladosRepo.findOne({ where: { cedula } });
  if (!persona) return null;

  const foto = await fotosRepo.findOne({ where: { Cedula: cedula } });
  return {
    ...persona,
    foto: foto && foto.Imagen ? Buffer.from(foto.Imagen).toString('base64') : null,
  };
}

module.exports = { consultaPadronCompleto };
module.exports.consultaPadronPorCedula = consultaPadronPorCedula; 