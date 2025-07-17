const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "SectorParaje",
  tableName: "SectorParaje",
  columns: {
    ID: { type: Number, primary: true, generated: false },
    IDCiudadSeccion: { type: Number, nullable: false },
    CodigoSector: { type: String, length: 4, nullable: true },
    Descripcion: { type: String, length: 70, nullable: true },
    Oficio: { type: "decimal", precision: 18, scale: 0, nullable: true },
    Estatus: { type: String, length: 1, nullable: true },
    RegID: { type: "uniqueidentifier", nullable: true },
  },
  relations: {
    ciudadSeccion: {
      type: "many-to-one",
      target: "CiudadSeccion",
      joinColumn: { name: "IDCiudadSeccion", referencedColumnName: "ID" },
      nullable: false,
    },
  },
}); 