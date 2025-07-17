const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "Provincia",
  tableName: "Provincia",
  columns: {
    ID: { type: Number, primary: true, generated: false },
    Descripcion: { type: String, length: 30, nullable: true },
    IDMunicipioCabecera: { type: Number, nullable: true },
    Oficio: { type: String, length: 10, nullable: true },
    Estatus: { type: String, length: 1, nullable: true },
    ZONA: { type: String, length: 2, nullable: true },
    RegID: { type: "uniqueidentifier", nullable: true },
    Region: { type: Number, nullable: true },
  },
  relations: {
    municipios: {
      type: "one-to-many",
      target: "Municipio",
      inverseSide: "provincia",
    },
  },
}); 