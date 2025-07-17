const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "CiudadSeccion",
  tableName: "CiudadSeccion",
  columns: {
    ID: { type: Number, primary: true, generated: false },
    IDMunicipio: { type: Number, nullable: false },
    IDDistritoMunicipal: { type: Number, nullable: true },
    CodigoCiudad: { type: String, length: 2, nullable: true },
    Descripcion: { type: String, length: 50, nullable: true },
    Oficio: { type: "bigint", nullable: true },
    Estatus: { type: String, length: 1, nullable: true },
    IdUsuarioCreacion: { type: Number, nullable: true },
    FechaCreacion: { type: "smalldatetime", nullable: true },
    IdUsuarioModificacion: { type: Number, nullable: true },
    FechaModificacion: { type: "smalldatetime", nullable: true },
    RegID: { type: "uniqueidentifier", nullable: true },
  },
  relations: {
    municipio: {
      type: "many-to-one",
      target: "Municipio",
      joinColumn: { name: "IDMunicipio", referencedColumnName: "ID" },
      nullable: false,
    },
  },
}); 