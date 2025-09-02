// Filtrar y paginar cedulados
exports.getCeduladosFiltrados = async (filtros, page = 1, limit = 10) => {
  const repo = AppDataSource.getRepository('Cedulados');
  const qb = repo.createQueryBuilder('c');

  // Filtros dinámicos
  if (filtros.provincia) {
    qb.andWhere('c.COD_PROVINCIA = :provincia', { provincia: filtros.provincia });
  }
  if (filtros.municipio) {
    qb.andWhere('c.COD_MUNICIPIO = :municipio', { municipio: filtros.municipio });
  }
  if (filtros.circunscripcion) {
    qb.andWhere('c.COD_CIRCUNSCRIPCION = :circunscripcion', { circunscripcion: filtros.circunscripcion });
  }
  if (filtros.distrito) {
    qb.andWhere('c.COD_CIUDAD = :distrito', { distrito: filtros.distrito });
  }
  if (filtros.sector) {
    qb.andWhere('c.COD_SECTOR = :sector', { sector: filtros.sector });
  }
  if (filtros.paraje) {
    qb.andWhere('c.COD_PARAJE = :paraje', { paraje: filtros.paraje });
  }
  if (filtros.recinto) {
    qb.andWhere('c.COD_RECINTO = :recinto', { recinto: filtros.recinto });
  }
  if (filtros.colegio) {
    qb.andWhere('c.COLEGIO = :colegio', { colegio: filtros.colegio });
  }
  if (filtros.sexo) {
    qb.andWhere('c.SEXO = :sexo', { sexo: filtros.sexo });
  }
  if (filtros.ocupacion) {
    qb.andWhere('c.COD_OCUP = :ocupacion', { ocupacion: filtros.ocupacion });
  }
  if (filtros.anios) {
    // Suponiendo que anios es un array de años de concurrencia electoral
    const aniosArr = Array.isArray(filtros.anios) ? filtros.anios : [filtros.anios];
    aniosArr.forEach(anio => {
      qb.andWhere(`c.V${anio} = 1`);
    });
  }

  // Paginación
  qb.skip((page - 1) * limit).take(limit);

  // Total para paginación
  const [data, total] = await qb.getManyAndCount();
  return {
    data,
    total,
    page,
    limit
  };
};
const { AppDataSource } = require('../config/data-source');
const Provincia = require('../entities/Provincia');
const Municipio = require('../entities/Municipio');
const Circunscripcion = require('../entities/Circunscripcion');
const Recinto = require('../entities/Recinto');
const Colegio = require('../entities/Colegio');
const CiudadSeccion = require('../entities/CiudadSeccion');
const SectorParaje = require('../entities/SectorParaje');

exports.getProvincias = async () => {
  const repo = AppDataSource.getRepository('Provincia');
  return await repo.find({ order: { Descripcion: 'ASC' } });
};

exports.getMunicipiosPorProvincia = async (provinciaId) => {
  const repo = AppDataSource.getRepository('Municipio');
  return await repo.find({ where: { IDProvincia: provinciaId }, order: { Descripcion: 'ASC' } });
};

exports.getCircunscripcionesPorProvincia = async (provinciaId) => {
  const repo = AppDataSource.getRepository('Circunscripcion');
  return await repo.find({ where: { IDProvincia: provinciaId }, order: { Descripcion: 'ASC' } });
};

exports.getRecintosPorCircunscripcion = async (circunscripcionId) => {
  const repo = AppDataSource.getRepository('Recinto');
  return await repo.find({ where: { IDCircunscripcion: circunscripcionId }, order: { Descripcion: 'ASC' } });
};

exports.getColegiosPorRecinto = async (recintoId) => {
  const repo = AppDataSource.getRepository('Colegio');
  return await repo.find({ where: { IDRecinto: recintoId }, order: { Descripcion: 'ASC' } });
};

exports.getCiudadSeccionPorMunicipio = async (municipioId) => {
  const repo = AppDataSource.getRepository('CiudadSeccion');
  return await repo.find({ where: { IDMunicipio: municipioId }, order: { Descripcion: 'ASC' } });
};

exports.getSectorParajePorCiudadSeccion = async (ciudadSeccionId) => {
  const repo = AppDataSource.getRepository('SectorParaje');
  return await repo.find({ where: { IDCiudadSeccion: ciudadSeccionId }, order: { Descripcion: 'ASC' } });
};

exports.getSexos = async () => {
  const repo = AppDataSource.getRepository('Cedulados');
  const result = await repo.createQueryBuilder('c')
    .select('DISTINCT c.SEXO', 'sexo')
    .where('c.SEXO IS NOT NULL')
    .orderBy('c.SEXO', 'ASC')
    .getRawMany();
  return result.map(r => r.sexo);
};

exports.getOcupaciones = async () => {
  const repo = AppDataSource.getRepository('Ocupacion');
  return await repo.find({ order: { Descripcion: 'ASC' } });
};

exports.getAnios = async () => {
  // Puedes ajustar los años según los campos de concurrencia electoral en Cedulados
  return [2004, 2006, 2008, 2010, 2012, 2016];
}; 