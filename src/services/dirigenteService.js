const { AppDataSource } = require('../config/data-source');
const Dirigente = require('../entities/Dirigente');
const Cedulados = require('../entities/Cedulados');

async function registrarDirigente(data) {
  const ceduladosRepo = AppDataSource.getRepository('Cedulados');
  const dirigenteRepo = AppDataSource.getRepository('Dirigente');

  // Validar que la cédula exista en el padrón
  const existe = await ceduladosRepo.findOne({ where: { cedula: data.Cedula } });
  if (!existe) throw new Error('La cédula no existe en el padrón');

  const nuevo = dirigenteRepo.create(data);
  return dirigenteRepo.save(nuevo);
}

module.exports = { registrarDirigente }; 