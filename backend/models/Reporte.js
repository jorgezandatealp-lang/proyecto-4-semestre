const mongoose = require("mongoose");

const reporteSchema = new mongoose.Schema({
  descripcion: {
    type: String,
    required: true
  },
  nombre: {
    type: String,
    default: "Anonimo"
  },
  imagen: {
    type: String
  },
  fecha: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Reporte", reporteSchema);