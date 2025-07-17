const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "Dirigente",
  tableName: "Dirigente",
  columns: {
    IdDirigente: { type: Number, primary: true, generated: true },
    Cedula: { type: String, length: 11, nullable: false },
    NombreCompleto: { type: String, length: 100, nullable: false },
    TelefonoCasa: { type: String, length: 15, nullable: true },
    TelefonoCelular: { type: String, length: 15, nullable: true },
    DireccionPrincipal: { type: String, length: 100, nullable: true },
    OtraDireccion: { type: String, length: 100, nullable: true },
    Municipio: { type: Number, nullable: false },
    Provincia: { type: Number, nullable: false },
    Recinto: { type: Number, nullable: false },
    Colegio: { type: Number, nullable: false },
    Comentario: { type: String, length: 255, nullable: true },
    CedulaUsuarioRegistro: { type: String, length: 11, nullable: false },
    TipoDirigente: { type: String, length: 20, nullable: false },
    FechaRegistro: { type: "datetime", nullable: false, default: () => "getdate()" },
  },
}); 