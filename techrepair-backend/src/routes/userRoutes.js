// src/routes/userRoutes.js
import express from "express";
import {
  registerUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
} from "../controllers/userController.js";

const router = express.Router();

// Crear usuario
router.post("/register", registerUser);

// Obtener todos los usuarios
router.get("/", getUsers);

// Obtener usuario por ID
router.get("/:id", getUserById);

// Actualizar usuario
router.put("/:id", updateUser);

// Eliminar usuario
router.delete("/:id", deleteUser);

export default router;
