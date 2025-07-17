const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "Circunscripcion",
  tableName: "Circunscripcion",
  columns: {
    ID: { type: Number, primary: true, generated: false },
    IDProvincia: { type: Number, nullable: false },
    CodigoCircunscripcion: { type: String, length: 2, nullable: true },
    Descripcion: { type: String, length: 50, nullable: true },
    RegID: { type: "uniqueidentifier", nullable: true },
  },
  relations: {
    provincia: {
      type: "many-to-one",
      target: "Provincia",
      joinColumn: { name: "IDProvincia", referencedColumnName: "ID" },
      nullable: false,
    },
  },
}); 