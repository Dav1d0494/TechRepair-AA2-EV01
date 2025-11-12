import User from '../models/User.js';

export const registerUser = async (req, res) => {
  const { nombre, email, password } = req.body;

  if (!nombre || !email || !password) {
    return res.status(400).json({ message: 'Todos los campos son obligatorios' });
  }

  try {
    const user = new User({ nombre, email, password });
    await user.save();
    res.status(201).json({ message: 'Usuario creado correctamente', user });
  } catch (error) {
    res.status(500).json({ message: 'Error al registrar usuario', error });
  }
};
