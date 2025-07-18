const { DataSource } = require('typeorm');
const config = require('../../ormconfig.js');

const AppDataSource = new DataSource(config);
 
module.exports = { AppDataSource }; 