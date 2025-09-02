async function consultaPadronCompleto() {
  const page = Number(global.reqQueryPage) || 1
  const limit = Number(global.reqQueryLimit) || 10
  const skip = (page - 1) * limit

  const ceduladosRepo = AppDataSource.getRepository('Cedulados')
  const fotosRepo = AppDataSource.getRepository('fotos')

  // Paso 1: obtener todas las cédulas que tienen foto
  const todasFotos = await fotosRepo.find()
  const cedulasConFotoSet = new Set(
    todasFotos.map((f) => f.Cedula?.toString().trim())
  )

  // Paso 2: buscar todos los cedulados que tengan esas cédulas
  const [padronFiltrado, total] = await ceduladosRepo.findAndCount({
    where: (qb) => {
      qb.where('cedula IN (:...cedulas)', {
        cedulas: Array.from(cedulasConFotoSet),
      })
    },
    skip,
    take: limit,
  })

  // Paso 3: Mapeamos las fotos a un Map para acceso rápido
  const fotosPagina = todasFotos.filter((f) =>
    padronFiltrado.some(
      (p) => p.cedula?.toString().trim() === f.Cedula?.toString().trim()
    )
  )

  const fotosMap = new Map(
    fotosPagina.map((f) => [f.Cedula?.toString().trim(), f.Imagen])
  )

  // Paso 4: Formatear el resultado
  const resultado = padronFiltrado.map((persona) => {
    const clave = persona.cedula?.toString().trim()
    const buffer = fotosMap.get(clave)

    return {
      ...persona,
      nombre_completo: persona.NombreCompleto,
      colegio: persona.COLEGIO,
      recinto: persona.COD_RECINTO,
      direccion: [
        persona.CALLE,
        persona.CASA,
        persona.EDIFICIO,
        persona.PISO,
        persona.APTO,
      ]
        .filter(Boolean)
        .join(' '),
      municipio: persona.COD_MUNICIPIO,
      distrito_municipal: persona.COD_CIUDAD,
      fotoUrl: buffer
        ? `data:image/jpeg;base64,${buffer.toString('base64')}`
        : null,
    }
  })

  return { total: cedulasConFotoSet.size, data: resultado }
}

async function consultaPadronPorCedula(cedula) {
  const ceduladosRepo = AppDataSource.getRepository('Cedulados')
  const fotosRepo = AppDataSource.getRepository('fotos')
  const municipioRepo = AppDataSource.getRepository('Municipio')
  const provinciaRepo = AppDataSource.getRepository('Provincia')
  const recintoRepo = AppDataSource.getRepository('Recinto')
  const ciudadSeccionRepo = AppDataSource.getRepository('CiudadSeccion')

  const persona = await ceduladosRepo.findOne({ where: { cedula } })
  if (!persona) return null

  console.log('COD_MUNICIPIO:', persona.COD_MUNICIPIO)
  console.log('COD_RECINTO:', persona.COD_RECINTO)
  console.log('COD_CIUDAD:', persona.COD_CIUDAD)

  // Municipio
  let municipio = null
  if (persona.COD_MUNICIPIO) {
    const municipioId = Number(persona.COD_MUNICIPIO)
    if (!isNaN(municipioId)) {
      municipio = await municipioRepo.findOne({ where: { ID: municipioId } })
      console.log('Buscando municipio con ID:', municipioId)
      console.log('Municipio encontrado:', municipio)
    } else {
      console.log(
        'COD_MUNICIPIO no es un número válido:',
        persona.COD_MUNICIPIO
      )
    }
  }

  // Provincia
  let provincia = null
  if (municipio && municipio.IDProvincia) {
    provincia = await provinciaRepo.findOne({
      where: { ID: municipio.IDProvincia },
    })
    console.log('Provincia encontrada:', provincia)
  }

  // Recinto
  let recinto = null
  if (persona.COD_RECINTO_ELECTORAL) {
    recinto = await recintoRepo.findOne({
      where: { CodigoRecinto: persona.COD_RECINTO_ELECTORAL },
    })
    console.log('Recinto encontrado:', recinto)
  }

  // Distrito Municipal
  let distritoMunicipal = null
  if (persona.COD_CIUDAD) {
    distritoMunicipal = await ciudadSeccionRepo.findOne({
      where: { CodigoCiudad: persona.COD_CIUDAD },
    })
    console.log('Distrito Municipal encontrado:', distritoMunicipal)
  }

  // Buscar la foto correspondiente
  const foto = await fotosRepo.findOne({ where: { Cedula: cedula } })
  return {
    ...persona,
    nombre_completo: persona.NombreCompleto,
    colegio: persona.COLEGIO,
    recinto: recinto ? recinto.Descripcion : '',
    direccion: [
      persona.CALLE,
      persona.CASA,
      persona.EDIFICIO,
      persona.PISO,
      persona.APTO,
    ]
      .filter(Boolean)
      .join(' '),
    municipio: municipio ? municipio.Descripcion : '',
    provincia: provincia ? provincia.Descripcion : '',
    distrito_municipal: distritoMunicipal ? distritoMunicipal.Descripcion : '',
    fotoUrl:
      foto && foto.Imagen
        ? `data:image/jpeg;base64,${Buffer.from(foto.Imagen).toString(
            'base64'
          )}`
        : null,
  }
}

module.exports = { consultaPadronCompleto }
module.exports.consultaPadronPorCedula = consultaPadronPorCedula
