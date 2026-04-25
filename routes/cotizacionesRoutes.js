const express = require("express");
const router = express.Router();

const {
  crearCotizacion,
  obtenerCotizaciones,
  eliminarCotizacion
} = require("../controllers/cotizacionesController");

router.post("/", crearCotizacion);
router.get("/", obtenerCotizaciones);
router.delete("/:id", eliminarCotizacion);

module.exports = router;