import { useState } from "react"
import { Link, useLocation } from "wouter"
import api from "../../services/api";
import "./Auth.css"

function Registro() {
    const [nombre, setNombre] = useState("")
    const [correo, setCorreo] = useState("")
    const [contrasena, setContrasena] = useState("")
    const [confirmar, setConfirmar] = useState("")
    const [error, setError] = useState("")
    const [verContrasena, setVerContrasena] = useState(false)
    const [verConfirmar, setVerConfirmar] = useState(false)

    const [location, setLocation] = useLocation()

    const manejarRegistro = () => {
        setError("")

        if (!nombre || !correo || !contrasena || !confirmar) {
            setError("Completá todos los campos")
            return
        }

        if (contrasena !== confirmar) {
            setError("Las contraseñas no coinciden")
            return
        }

        api.post("/usuarios/registro", { nombre, correo, contrasena })
            .then(() => {
                alert("Cuenta creada con éxito")
                setLocation("/login")
            })
            .catch((err) => {
                setError(err.response?.data?.error || "Error al registrarse")
            })
    }

    return (
        <div className="auth">
            <form className="auth__tarjeta">
                <h2 className="auth__titulo">Registrarse</h2>

                <div className="auth__campo">
                    <label className="auth__etiqueta" htmlFor="registro-usuario">Nombre de usuario</label>
                    <input
                        className="auth__input"
                        id="registro-usuario"
                        type="text"
                        value={nombre}
                        onChange={(e) => setNombre(e.target.value)}
                    />
                </div>

                <div className="auth__campo">
                    <label className="auth__etiqueta" htmlFor="registro-correo">Correo electronico</label>
                    <div className="auth__caja">
                        <input
                            className="auth__input"
                            id="registro-correo"
                            type="email"
                            value={correo}
                            onChange={(e) => setCorreo(e.target.value)}
                        />
                        <img className="auth__icono" src="/icons/correo-icon.svg" alt="" />
                    </div>
                </div>

                <div className="auth__campo">
                    <label className="auth__etiqueta" htmlFor="registro-contrasena">Contraseña</label>
                    <div className="auth__caja">
                        <input
                            className="auth__input"
                            id="registro-contrasena"
                            type={verContrasena ? "text" : "password"}
                            value={contrasena}
                            onChange={(e) => setContrasena(e.target.value)}
                        />
                        <button className="auth__icono" type="button" aria-label="Mostrar contraseña" onClick={() => setVerContrasena(!verContrasena)}>
                            <img src={verContrasena ? "/icons/ojo-abierto-icon.svg" : "/icons/ojo-cerrado-icon.svg"}/>
                        </button>
                    </div>
                </div>

                <div className="auth__campo">
                    <label className="auth__etiqueta" htmlFor="registro-confirmar">Confirmar contraseña</label>
                    <div className="auth__caja">
                        <input
                            className="auth__input"
                            id="registro-confirmar"
                            type={verConfirmar ? "text" : "password"}
                            value={confirmar}
                            onChange={(e) => setConfirmar(e.target.value)}
                        />
                        <button className="auth__icono" type="button" aria-label="Mostrar contraseña" onClick={() => setVerConfirmar(!verConfirmar)}>
                            <img src={verConfirmar ? "/icons/ojo-abierto-icon.svg" : "/icons/ojo-cerrado-icon.svg"}/>
                        </button>
                    </div>
                </div>

                {error && <p className="auth__error">{error}</p>}

                <button className="auth__boton" type="button" onClick={manejarRegistro}>Registrarse</button>
                <p className="auth__cambio">¿Ya tenes cuenta? <Link href="/login">Inicia sesión</Link></p>
            </form>
        </div>
    )
}

export default Registro