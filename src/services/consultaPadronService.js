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
    nombre_completo: persona.NombreCompleto,
    colegio: persona.COLEGIO,
    recinto: persona.COD_RECINTO,
    direccion: [persona.CALLE, persona.CASA, persona.EDIFICIO, persona.PISO, persona.APTO].filter(Boolean).join(' '),
    municipio: persona.COD_MUNICIPIO,
    distrito_municipal: persona.COD_CIUDAD,
    foto: fotosMap.has(persona.cedula) && fotosMap.get(persona.cedula)
      ? Buffer.from(fotosMap.get(persona.cedula)).toString('base64')
      : null
  }));
}

async function consultaPadronPorCedula(cedula) {
  const ceduladosRepo = AppDataSource.getRepository('Cedulados');
  const fotosRepo = AppDataSource.getRepository('FotosPRMJce');
  const municipioRepo = AppDataSource.getRepository('Municipio');
  const provinciaRepo = AppDataSource.getRepository('Provincia');
  const recintoRepo = AppDataSource.getRepository('Recinto');
  const ciudadSeccionRepo = AppDataSource.getRepository('CiudadSeccion');

  const persona = await ceduladosRepo.findOne({ where: { cedula } });
  if (!persona) return null;

  console.log('COD_MUNICIPIO:', persona.COD_MUNICIPIO);
  console.log('COD_RECINTO:', persona.COD_RECINTO);
  console.log('COD_CIUDAD:', persona.COD_CIUDAD);

  // Municipio
  let municipio = null;
  if (persona.COD_MUNICIPIO) {
    const municipioId = Number(persona.COD_MUNICIPIO);
    if (!isNaN(municipioId)) {
      municipio = await municipioRepo.findOne({ where: { ID: municipioId } });
      console.log('Buscando municipio con ID:', municipioId);
      console.log('Municipio encontrado:', municipio);
    } else {
      console.log('COD_MUNICIPIO no es un número válido:', persona.COD_MUNICIPIO);
    }
  }

  // Provincia
  let provincia = null;
  if (municipio && municipio.IDProvincia) {
    provincia = await provinciaRepo.findOne({ where: { ID: municipio.IDProvincia } });
    console.log('Provincia encontrada:', provincia);
  }

  // Recinto
  let recinto = null;
  if (persona.COD_RECINTO_ELECTORAL) {
    recinto = await recintoRepo.findOne({ where: { CodigoRecinto: persona.COD_RECINTO_ELECTORAL } });
    console.log('Recinto encontrado:', recinto);
  }

  // Distrito Municipal
  let distritoMunicipal = null;
  if (persona.COD_CIUDAD) {
    distritoMunicipal = await ciudadSeccionRepo.findOne({ where: { CodigoCiudad: persona.COD_CIUDAD } });
    console.log('Distrito Municipal encontrado:', distritoMunicipal);
  }

  const foto = await fotosRepo.findOne({ where: { Cedula: cedula } });
  return {
    ...persona,
    nombre_completo: persona.NombreCompleto,
    colegio: persona.COLEGIO,
    recinto: recinto ? recinto.Descripcion : '',
    direccion: [persona.CALLE, persona.CASA, persona.EDIFICIO, persona.PISO, persona.APTO].filter(Boolean).join(' '),
    municipio: municipio ? municipio.Descripcion : '',
    provincia: provincia ? provincia.Descripcion : '',
    distrito_municipal: distritoMunicipal ? distritoMunicipal.Descripcion : '',
    foto: foto && foto.Imagen ? Buffer.from(foto.Imagen).toString('base64') : null,
  };
}

module.exports = { consultaPadronCompleto };
module.exports.consultaPadronPorCedula = consultaPadronPorCedula; 