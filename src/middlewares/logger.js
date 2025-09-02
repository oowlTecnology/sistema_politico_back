const logger = (req, res, next) => {
  const start = Date.now();
  
  // Log de la petición entrante
  console.log('\n' + '='.repeat(80));
  console.log(`🚀 PETICIÓN ENTRANTE: ${req.method} ${req.url}`);
  console.log(`📅 Timestamp: ${new Date().toISOString()}`);
  console.log(`🌐 IP: ${req.ip || req.connection.remoteAddress}`);
  console.log(`👤 User-Agent: ${req.get('User-Agent')}`);
  
  // Log de headers importantes
  if (req.headers.authorization) {
    console.log(`🔑 Authorization: ${req.headers.authorization.substring(0, 20)}...`);
  }
  if (req.headers['content-type']) {
    console.log(`📋 Content-Type: ${req.headers['content-type']}`);
  }
  
  // Log del body si existe
  if (req.body && Object.keys(req.body).length > 0) {
    console.log('📦 Body de la petición:');
    console.log(JSON.stringify(req.body, null, 2));
  }
  
  // Log de query parameters si existen
  if (req.query && Object.keys(req.query).length > 0) {
    console.log('🔍 Query Parameters:');
    console.log(JSON.stringify(req.query, null, 2));
  }
  
  // Log de parámetros de ruta si existen
  if (req.params && Object.keys(req.params).length > 0) {
    console.log('📍 Route Parameters:');
    console.log(JSON.stringify(req.params, null, 2));
  }
  
  console.log('='.repeat(80));
  
  // Interceptar la respuesta para logging
  const originalSend = res.send;
  res.send = function(data) {
    const duration = Date.now() - start;
    
    console.log('\n' + '='.repeat(80));
    console.log(`✅ RESPUESTA ENVIADA: ${req.method} ${req.url}`);
    console.log(`⏱️  Duración: ${duration}ms`);
    console.log(`📊 Status: ${res.statusCode}`);
    console.log(`📏 Tamaño: ${JSON.stringify(data).length} caracteres`);
    
    // Log del body de respuesta si es JSON
    if (res.get('Content-Type') && res.get('Content-Type').includes('application/json')) {
      try {
        const responseData = JSON.parse(data);
        console.log('📤 Response Body:');
        console.log(JSON.stringify(responseData, null, 2));
      } catch (e) {
        console.log('📤 Response Body (raw):', data);
      }
    }
    
    console.log('='.repeat(80) + '\n');
    
    originalSend.call(this, data);
  };
  
  next();
};

module.exports = logger;
