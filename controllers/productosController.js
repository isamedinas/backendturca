const Producto = require("../models/Producto");

const crearProducto = async (req, res) => {
  try {
    const producto = await Producto.create(req.body);
    res.status(201).json(producto);
  } catch (error) {
    res.status(500).json({ mensaje: error.message });
  }
};

const obtenerProductos = async (req, res) => {
  const productos = await Producto.find();
  res.json(productos);
};

const obtenerProductoPorId = async (req, res) => {
  const producto = await Producto.findById(req.params.id);
  res.json(producto);
};

const actualizarProducto = async (req, res) => {
  const producto = await Producto.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(producto);
};

const eliminarProducto = async (req, res) => {
  await Producto.findByIdAndDelete(req.params.id);
  res.json({ mensaje: "Producto eliminado" });
};

module.exports = {
  crearProducto,
  obtenerProductos,
  obtenerProductoPorId,
  actualizarProducto,
  eliminarProducto
};