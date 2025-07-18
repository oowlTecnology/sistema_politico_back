const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "Cedulados",
  tableName: "Cedulados",
  columns: {
    Orden: {
      type: Number,
      nullable: false,
      primary: false,
    },
    FECHA_NAC: {
      type: "datetime",
      nullable: true,
    },
    LUGAR_NAC: {
      type: String,
      length: 30,
      nullable: true,
    },
    CED_A_NUM: {
      type: String,
      length: 6,
      nullable: true,
    },
    CED_A_SERI: {
      type: String,
      length: 3,
      nullable: true,
    },
    CED_A_SEXO: {
      type: String,
      length: 1,
      nullable: true,
    },
    CALLE: {
      type: String,
      length: 25,
      nullable: true,
    },
    CASA: {
      type: String,
      length: 5,
      nullable: true,
    },
    EDIFICIO: {
      type: String,
      length: 25,
      nullable: true,
    },
    PISO: {
      type: String,
      length: 2,
      nullable: true,
    },
    APTO: {
      type: String,
      length: 5,
      nullable: true,
    },
    TELEFONO: {
      type: String,
      length: 20,
      nullable: true,
    },
    COD_MUNICIPIO: {
      type: String,
      length: 3,
      nullable: true,
    },
    COD_CIUDAD: {
      type: String,
      length: 2,
      nullable: true,
    },
    COD_SECTOR: {
      type: String,
      length: 4,
      nullable: true,
    },
    COD_PIEL: {
      type: "decimal",
      precision: 2,
      scale: 0,
      nullable: true,
    },
    COD_SANGRE: {
      type: "decimal",
      precision: 2,
      scale: 0,
      nullable: true,
    },
    SEXO: {
      type: String,
      length: 1,
      nullable: true,
    },
    SENAS_PART: {
      type: String,
      length: 25,
      nullable: true,
    },
    COD_OCUP: {
      type: "decimal",
      precision: 3,
      scale: 0,
      nullable: true,
    },
    COD_NACION: {
      type: "decimal",
      precision: 3,
      scale: 0,
      nullable: true,
    },
    EST_CIVIL: {
      type: String,
      length: 1,
      nullable: true,
    },
    NUM_PASAPO: {
      type: String,
      length: 12,
      nullable: true,
    },
    NUM_RESIDE: {
      type: String,
      length: 12,
      nullable: true,
    },
    COD_MUNICIPIO_ELECTORAL: {
      type: String,
      length: 3,
      nullable: true,
    },
    COD_RECINTO_ELECTORAL: {
      type: String,
      length: 5,
      nullable: true,
    },
    COD_RECINTO: {
      type: String,
      length: 5,
      nullable: true,
    },
    COLEGIO: {
      type: String,
      length: 6,
      nullable: true,
    },
    ESTATUS: {
      type: String,
      length: 1,
      nullable: true,
    },
    V2004: {
      type: "tinyint",
      nullable: true,
    },
    V2006: {
      type: "tinyint",
      nullable: true,
    },
    V2008: {
      type: "tinyint",
      nullable: true,
    },
    V2010: {
      type: "tinyint",
      nullable: true,
    },
    V2012: {
      type: "tinyint",
      nullable: true,
    },
    V2016: {
      type: "tinyint",
      nullable: true,
    },
    pld: {
      type: "tinyint",
      nullable: true,
    },
    prd: {
      type: "tinyint",
      nullable: true,
    },
    prsc: {
      type: "tinyint",
      nullable: true,
    },
    psc: {
      type: "tinyint",
      nullable: true,
    },
    prm: {
      type: "tinyint",
      nullable: true,
    },
    TELEFONOS_PA: {
      type: String,
      length: 100,
      nullable: true,
    },
    mes_nac: {
      type: "tinyint",
      nullable: true,
    },
    dia_nac: {
      type: "tinyint",
      nullable: true,
    },
    edad_proc: {
      type: "tinyint",
      nullable: true,
    },
    mesdia_nac: {
      type: "smallint",
      nullable: true,
    },
    cedula: {
      type: String,
      length: 11,
      primary: true,
      unique: true,
      nullable: false,
    },
    NombreCompleto: {
      type: String,
      length: 90,
      nullable: true,
    },
  },
}); 