import { useState } from "react";
import axios from "axios";
import "./index.css";

function App() {
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [pantalla, setPantalla] = useState("login");
  const [mensajeProtegido, setMensajeProtegido] = useState("");

  const iniciarSesion = async (e) => {
    e.preventDefault();

    try {
      const respuesta = await axios.post("http://localhost:3000/login", {
        correo,
        password,
      });

      localStorage.setItem("token", respuesta.data.token);
      console.log("TOKEN:", respuesta.data.token);

      setMensaje("Inicio de sesión exitoso");
      setPantalla("protegida");
      consumirProtegido();
    } catch (error) {
      setMensaje(error.response?.data?.mensaje || "Error al iniciar sesión");
    }
  };

  const consumirProtegido = async () => {
    try {
      const token = localStorage.getItem("token");

      const respuesta = await axios.get("http://localhost:3000/protegido", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setMensajeProtegido(respuesta.data.mensaje);
    } catch (error) {
      setMensajeProtegido("No tienes acceso. Token inválido.");
    }
  };

  const cerrarSesion = () => {
    localStorage.removeItem("token");
    setPantalla("login");
    setCorreo("");
    setPassword("");
    setMensaje("");
    setMensajeProtegido("");
  };

  if (pantalla === "protegida") {
    return (
      <div className="contenedor">
        <div className="card">
          <h1>Pantalla Protegida</h1>
          <p>{mensajeProtegido}</p>
          <button onClick={cerrarSesion}>Cerrar Sesión</button>
        </div>
      </div>
    );
  }

  return (
    <div className="contenedor">
      <div className="card">
        <h1>Sistema Login JWT</h1>

        <form onSubmit={iniciarSesion}>
          <input
            type="email"
            placeholder="Correo"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
          />

          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">Iniciar Sesión</button>
        </form>

        <h3>{mensaje}</h3>
      </div>
    </div>
  );
}

export default App;