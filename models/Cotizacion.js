const mongoose = require("mongoose");

const cotizacionSchema = new mongoose.Schema(
  {
    nombre: { type: String, required: true },
    telefono: { type: String, required: true },
    mensaje: { type: String, required: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Cotizacion", cotizacionSchema);