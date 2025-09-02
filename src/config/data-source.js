const { DataSource } = require('typeorm');
const config = require('../../ormconfig.js');

console.log(config);

const AppDataSource = new DataSource({
    type: 'mssql',
    server: 'localhost',
    database: 'master',
    trustedConnection: true,
    integratedSecurity: true,
    entities: [__dirname + '/../entities/*.js'],
    options: {
        enableArithAbort: true,
        requestTimeout: 30000,
        connectionTimeout: 30000,
    },
});
 
module.exports = { AppDataSource }; 