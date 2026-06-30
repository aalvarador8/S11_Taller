let idAutomatico = 1;

class Usuario {
  constructor(correo, password) {
    this.id = idAutomatico++;
    this.correo = correo;
    this.password = password;
  }
}

module.exports = Usuario;