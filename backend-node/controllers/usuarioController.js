const jwt = require("jsonwebtoken");
const Usuario = require("../models/usuario");

const SECRET_KEY = "mi_clave_secreta";

let usuarios = [];

const crearUsuario = (req, res) => {
  const { correo, password } = req.body;

  if (!correo || !password) {
    return res.status(400).json({
      mensaje: "Correo y password son obligatorios"
    });
  }

  const existe = usuarios.find((u) => u.correo === correo);

  if (existe) {
    return res.status(409).json({
      mensaje: "El correo ya está registrado"
    });
  }

  const nuevoUsuario = new Usuario(correo, password);
  usuarios.push(nuevoUsuario);

  res.status(201).json({
    mensaje: "Usuario creado correctamente",
    usuario: nuevoUsuario
  });
};

const listarUsuarios = (req, res) => {
  res.json(usuarios);
};

const eliminarUsuario = (req, res) => {
  const id = Number(req.params.id);

  const existe = usuarios.find((u) => u.id === id);

  if (!existe) {
    return res.status(404).json({
      mensaje: "Usuario no encontrado"
    });
  }

  usuarios = usuarios.filter((u) => u.id !== id);

  res.json({
    mensaje: "Usuario eliminado correctamente"
  });
};

const login = (req, res) => {
  const { correo, password } = req.body;

  if (!correo || !password) {
    return res.status(400).json({
      mensaje: "Correo y password son obligatorios"
    });
  }

  const usuario = usuarios.find((u) => u.correo === correo);

  if (!usuario) {
    return res.status(404).json({
      mensaje: "El usuario no existe"
    });
  }

  if (usuario.password !== password) {
    return res.status(401).json({
      mensaje: "Contraseña incorrecta"
    });
  }

  const token = jwt.sign(
    {
      id: usuario.id,
      correo: usuario.correo
    },
    SECRET_KEY,
    {
      expiresIn: "1h"
    }
  );

  console.log("TOKEN GENERADO:", token);

  res.json({
    mensaje: "Login exitoso",
    token
  });
};

const protegido = (req, res) => {
  res.json({
    mensaje: "Acceso permitido al endpoint protegido",
    usuario: req.usuario
  });
};

module.exports = {
  crearUsuario,
  listarUsuarios,
  eliminarUsuario,
  login,
  protegido,
  SECRET_KEY
};