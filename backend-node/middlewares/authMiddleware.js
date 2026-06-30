const jwt = require("jsonwebtoken");
const { SECRET_KEY } = require("../controllers/usuarioController");

function verificarToken(req, res, next) {
  const authHeader = req.headers["authorization"];

  if (!authHeader) {
    return res.status(403).json({
      mensaje: "Token requerido"
    });
  }

  const token = authHeader.split(" ")[1];

  jwt.verify(token, SECRET_KEY, (error, usuario) => {
    if (error) {
      return res.status(401).json({
        mensaje: "Token inválido o expirado"
      });
    }

    req.usuario = usuario;
    next();
  });
}

module.exports = verificarToken;