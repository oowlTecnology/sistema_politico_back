const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "Cedulados",
  tableName: "Cedulados",
  columns: {
    cedula: {
      type: String,
      primary: true,
      length: 11,
      unique: true,
    },
    nombres: {
      type: String,
      length: 50,
      nullable: false,
    },
    apellido1: {
      type: String,
      length: 30,
      nullable: false,
    },
    apellido2: {
      type: String,
      length: 30,
      nullable: true,
    },
    fechanacimiento: {
      type: "datetime",
      nullable: true,
    },
    lugarnacimiento: {
      type: String,
      length: 50,
      nullable: true,
    },
    idSectorPAraje: {
      type: Number,
      nullable: true,
    },
    idcolegio: {
      type: Number,
      nullable: true,
    },
    idEstatus: {
      type: String,
      length: 1,
      nullable: true,
    },
    idpiel: {
      type: Number,
      nullable: true,
    },
    idsexo: {
      type: String,
      length: 1,
      nullable: true,
    },
    idsangre: {
      type: Number,
      nullable: true,
    },
    idocupacion: {
      type: Number,
      nullable: true,
    },
    idnacionalidad: {
      type: Number,
      nullable: true,
    },
    idestadocivil: {
      type: String,
      length: 1,
      nullable: true,
    },
  },
}); 