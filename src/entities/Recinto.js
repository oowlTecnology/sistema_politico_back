const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "Recinto",
  tableName: "Recinto",
  columns: {
    ID: { type: Number, primary: true, generated: false },
    CodigoRecinto: { type: String, length: 5, nullable: true },
    Descripcion: { type: String, length: 60, nullable: true },
    Direccion: { type: String, length: 60, nullable: true },
    IDSectorParaje: { type: Number, nullable: true },
    IDCircunscripcion: { type: Number, nullable: true },
    IDBarrio: { type: Number, nullable: true },
    CapacidadRecinto: { type: Number, nullable: true },
    Oficio: { type: Number, nullable: true },
    Estatus: { type: String, length: 1, nullable: true },
    DescripcionLarga: { type: String, length: 255, nullable: true },
    DireccionLarga: { type: String, length: 255, nullable: true },
    Tipo: { type: String, length: 1, nullable: true },
    Codigo: { type: Number, nullable: true },
    RegID: { type: "uniqueidentifier", nullable: true },
  },
  relations: {
    circunscripcion: {
      type: "many-to-one",
      target: "Circunscripcion",
      joinColumn: { name: "IDCircunscripcion", referencedColumnName: "ID" },
      nullable: true,
    },
    sectorParaje: {
      type: "many-to-one",
      target: "SectorParaje",
      joinColumn: { name: "IDSectorParaje", referencedColumnName: "ID" },
      nullable: true,
    },
  },
}); 