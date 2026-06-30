const express = require("express");
const router = express.Router();

const {
  crearUsuario,
  listarUsuarios,
  eliminarUsuario,
  login,
  protegido
} = require("../controllers/usuarioController");

const verificarToken = require("../middlewares/authMiddleware");

router.post("/usuarios", crearUsuario);
router.get("/usuarios", listarUsuarios);
router.delete("/usuarios/:id", eliminarUsuario);

router.post("/login", login);
router.get("/protegido", verificarToken, protegido);

module.exports = router;