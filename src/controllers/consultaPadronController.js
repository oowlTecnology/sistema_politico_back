const { consultaPadronCompleto } = require('../services/consultaPadronService')
const { consultaPadronPorCedula } = require('../services/consultaPadronService')

async function getConsultaPadron(req, res) {
  try {
    // Guardar parámetros de paginación
    global.reqQueryPage = req.query.page
    global.reqQueryLimit = req.query.limit

    // Obtener todos los datos
    const resultado = await consultaPadronCompleto()

    // Mostrar en consola para ver la estructura exacta
    console.log('🔍 Resultado completo recibido:', resultado)

    // Validar estructura esperada
    if (!resultado || !Array.isArray(resultado.data)) {
      return res
        .status(500)
        .json({ error: 'Estructura inesperada en respuesta del servicio' })
    }

    // Filtrar solo los que tengan imagen (ajusta si el campo se llama distinto)
    const filtrados = resultado.data.filter(
      (item) => item.foto || item.imagen || item.fotoUrl
    )

    res.json({
      data: filtrados,
      total: filtrados.length,
    })
  } catch (err) {
    console.error('❌ Error en getConsultaPadron:', err)
    res.status(500).json({ error: 'Error interno', detalle: err.message })
  }
}

async function getConsultaPadronPorCedula(req, res) {
  const { cedula } = req.params
  if (!cedula) return res.status(400).json({ error: 'Cédula requerida' })

  try {
    const resultado = await consultaPadronPorCedula(cedula)
    if (!resultado) return res.status(404).json({ error: 'No encontrado' })

    res.json(resultado)
  } catch (err) {
    console.error('❌ Error en getConsultaPadronPorCedula:', err)
    res.status(500).json({ error: 'Error interno', detalle: err.message })
  }
}

// Exportar ambos métodos
module.exports = {
  getConsultaPadron,
  getConsultaPadronPorCedula,
}
