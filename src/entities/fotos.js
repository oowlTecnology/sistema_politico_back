const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "fotos",
  tableName: "fotos",
  columns: {
    Cedula: {
      type: String,
      primary: true,
      length: 11,
      unique: true,
    },
    Imagen: {
      type: "varbinary",
      nullable: true,
    },
    Fecha: {
      type: "datetime",
      nullable: true,
    },
  },
  relations: {
    cedulado: {
      type: "one-to-one",
      target: "Cedulados",
      joinColumn: {
        name: "Cedula",
        referencedColumnName: "cedula",
      },
      cascade: false,
      eager: false,
    },
  },
});
