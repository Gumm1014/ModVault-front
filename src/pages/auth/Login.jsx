import { useState } from "react"
import { Link, useLocation } from "wouter"
import api from "../../services/api";
import "./Auth.css"

function Login() {
    const [correo, setCorreo] = useState("")
    const [contrasena, setContrasena] = useState("")
    const [verContrasena, setVerContrasena] = useState(false)
    const [error, setError] = useState("")

    const [location, setLocation] = useLocation()

    const manejarLogin = () => {
        setError("")

        if (!correo || !contrasena) {
            setError("Completá todos los campos")
            return
        }

        api.post("/usuarios/login", { correo, contrasena })
            .then((res) => {
                localStorage.setItem("token", res.data.token)
                alert("Sesión iniciada con éxito")
                setLocation("/")
            })
            .catch((err) => {
                setError(err.response?.data?.error || "Error al iniciar sesión")
            })
    }

    return (
        <div className="auth">
            <form className="auth__tarjeta">
                <h2 className="auth__titulo">Inicio Sesión en ModVault</h2>

                <div className="auth__campo">
                    <label className="auth__etiqueta" htmlFor="login-correo">Correo electronico</label>
                    <div className="auth__caja">
                        <input
                            className="auth__input"
                            id="login-correo"
                            type="email"
                            value={correo}
                            onChange={(e) => setCorreo(e.target.value)}
                        />
                        <img className="auth__icono" src="/icons/correo-icon.svg" alt="" />
                    </div>
                </div>

                <div className="auth__campo">
                    <label className="auth__etiqueta" htmlFor="login-contrasena">Contraseña</label>
                    <div className="auth__caja">
                        <input
                            className="auth__input"
                            id="login-contrasena"
                            type={verContrasena ? "text" : "password"}
                            value={contrasena}
                            onChange={(e) => setContrasena(e.target.value)}
                        />
                        <button
                            className="auth__icono"
                            type="button"
                            aria-label="Mostrar contraseña"
                            onClick={() => setVerContrasena(!verContrasena)}
                        >
                            <img
                                src={verContrasena ? "/icons/ojo-abierto-icon.svg" : "/icons/ojo-cerrado-icon.svg"}
                                alt=""
                            />
                        </button>
                    </div>
                </div>

                {error && <p className="auth__error">{error}</p>}

                <button className="auth__boton" type="button" onClick={manejarLogin}>Iniciar Sesión</button>
                <p className="auth__cambio">¿No tenes cuenta? <Link href="/registro">Registrate</Link></p>
            </form>
        </div>
    )
}

export default Login