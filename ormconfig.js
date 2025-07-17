module.exports = {
  type: 'mssql',
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT ? parseInt(process.env.DB_PORT) : 1433,
  username: process.env.DB_USER || 'sa',
  password: process.env.DB_PASS || '!@Qwerty*',
  database: process.env.DB_NAME || 'political_db',
  synchronize: false, // No modificar estructura en base existente
  logging: false,
  entities: [__dirname + '/src/entities/*.js'],
  options: {
    encrypt: false,
    trustServerCertificate: true,
  },
}; 