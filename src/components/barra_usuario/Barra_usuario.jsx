import { useLocation } from "wouter"
import { obtenerUsuario } from "../../services/api"
import "./Barra_usuario.css"

function Barra_usuario({ titulo }) {
    const [, setLocation] = useLocation()
    const usuario = obtenerUsuario()

    const cerrarSesion = () => {
        localStorage.removeItem("token")
        setLocation("/")
    }

    return (
        <div className="perfil__barra">
            <h2 className="perfil__usuario">{titulo || usuario?.nombre}</h2>
            <button className="perfil__cerrar" type="button" onClick={cerrarSesion}>
                Cerrar Sesión
            </button>
        </div>
    )
}

export default Barra_usuario