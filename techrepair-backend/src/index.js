import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/database.js";
import userRoutes from "./routes/userRoutes.js";

dotenv.config();
const app = express();

// Middleware para JSON
app.use(express.json());

// Conexión a la base de datos
connectDB();

// Rutas
app.use("/api/users", userRoutes);

// Puerto
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor corriendo en puerto ${PORT}`));
