const { AppDataSource } = require('../config/data-source');
const Cedulados = require('../entities/Cedulados');

// Ejemplo: contar cedulados por provincia
async function countCeduladosPorProvincia(idProvincia) {
  const repo = AppDataSource.getRepository('Cedulados');
  return repo.count({ where: { idSectorPAraje: idProvincia } });
}

// Ejemplo: porcentaje por sexo
async function porcentajePorSexo() {
  const repo = AppDataSource.getRepository('Cedulados');
  const total = await repo.count();
  const hombres = await repo.count({ where: { idsexo: 'M' } });
  const mujeres = await repo.count({ where: { idsexo: 'F' } });
  return {
    hombres: total ? (hombres / total) * 100 : 0,
    mujeres: total ? (mujeres / total) * 100 : 0,
  };
}

module.exports = {
  countCeduladosPorProvincia,
  porcentajePorSexo,
}; 