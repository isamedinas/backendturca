const Cotizacion = require("../models/Cotizacion");

const crearCotizacion = async (req, res) => {
  const cotizacion = await Cotizacion.create(req.body);
  res.status(201).json(cotizacion);
};

const obtenerCotizaciones = async (req, res) => {
  const cotizaciones = await Cotizacion.find();
  res.json(cotizaciones);
};

const eliminarCotizacion = async (req, res) => {
  await Cotizacion.findByIdAndDelete(req.params.id);
  res.json({ mensaje: "Cotización eliminada" });
};

module.exports = {
  crearCotizacion,
  obtenerCotizaciones,
  eliminarCotizacion
};