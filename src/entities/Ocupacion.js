const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "Ocupacion",
  tableName: "Ocupacion",
  columns: {
    ID: { type: Number, primary: true, generated: false },
    Descripcion: { type: String, length: 30, nullable: true },
    RequiereTitulo: { type: String, length: 1, nullable: true },
    Estatus: { type: String, length: 1, nullable: true },
    FechaCreacion: { type: "smalldatetime", nullable: true },
    IdUsuarioCreacion: { type: Number, nullable: true },
    RegID: { type: "uniqueidentifier", nullable: true },
    Militar: { type: String, length: 1, nullable: true },
  },
}); 