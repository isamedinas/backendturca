require("dotenv").config();
const express = require("express");
const cors = require("cors");
const conectarDB = require("./config/db");

const productosRoutes = require("./routes/productosRoutes");
const cotizacionesRoutes = require("./routes/cotizacionesRoutes");

const app = express();

conectarDB();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API La Turca funcionando");
});

app.use("/api/productos", productosRoutes);
app.use("/api/cotizaciones", cotizacionesRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});