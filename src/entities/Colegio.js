const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "Colegio",
  tableName: "Colegio",
  columns: {
    IDColegio: { type: Number, primary: true, generated: false },
    CodigoColegio: { type: String, length: 6, nullable: true },
    IDMunicipio: { type: Number, nullable: false },
    Descripcion: { type: String, length: 60, nullable: false },
    IDRecinto: { type: Number, nullable: false },
    TieneCupo: { type: String, length: 1, nullable: true },
    CantidadInscritos: { type: Number, nullable: true },
    CantidadReservada: { type: Number, nullable: true },
    RegID: { type: "uniqueidentifier", nullable: true },
  },
  relations: {
    municipio: {
      type: "many-to-one",
      target: "Municipio",
      joinColumn: { name: "IDMunicipio", referencedColumnName: "ID" },
      nullable: false,
    },
    recinto: {
      type: "many-to-one",
      target: "Recinto",
      joinColumn: { name: "IDRecinto", referencedColumnName: "ID" },
      nullable: false,
    },
  },
}); 