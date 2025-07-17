const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "Usuario",
  tableName: "Usuario",
  columns: {
    cedula: { type: String, length: 11, primary: true },
    password: { type: String, length: 255, nullable: false },
    rol: { type: String, length: 20, nullable: false },
    activo: { type: Boolean, default: true },
  },
}); 