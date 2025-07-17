const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "Municipio",
  tableName: "Municipio",
  columns: {
    ID: { type: Number, primary: true, generated: false },
    Descripcion: { type: String, length: 35, nullable: true },
    IDProvincia: { type: Number, nullable: false },
    IDMunicipioPadre: { type: Number, nullable: true },
    Oficio: { type: "decimal", precision: 18, scale: 0, nullable: true },
    Estatus: { type: String, length: 1, nullable: true },
    DM: { type: String, length: 1, nullable: true },
    IdUsuarioCreacion: { type: Number, nullable: true },
    FechaCreacion: { type: "smalldatetime", nullable: true },
    IdUsuarioModificacion: { type: Number, nullable: true },
    FechaModificacion: { type: "smalldatetime", nullable: true },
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