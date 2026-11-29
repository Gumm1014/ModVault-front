import { useState, useEffect } from "react"
import { Link } from "wouter"
import api, { ARCHIVOS_URL } from "../../services/api"
import Paginacion from "../../components/Paginacion/Paginacion"
import Barra_usuario from "../../components/barra_usuario/Barra_usuario"
import "./Admin.css"

function PanelMods() {
    const [mods, setMods] = useState([])

    useEffect(() => {
        traerMods()
    }, [])

    const traerMods = () => {
        api.get("/mods")
            .then((resp) => {
                setMods(resp.data.mods)
            })
            .catch((err) => {
                console.error(err)
            })
    }

    const eliminar = (id) => {
        if (!confirm("¿Seguro que querés eliminar este mod?")) {
            return
        }

        api.delete("/mods/" + id)
            .then(() => {
                traerMods()
            })
            .catch((err) => {
                alert(err.response?.data?.error || "Error al eliminar el mod")
            })
    }

    return (
        <>
            <Barra_usuario titulo={"Panel Administrador"} />

            <div className="admin__contenido">
                <nav className="admin__tabs">
                    <Link href="/admin" className="admin__tab">Juegos</Link>
                    <Link href="/admin/mods" className="admin__tab admin__tab--activa">Mods</Link>
                </nav>

                <div className="admin__tabla-caja">
                    <table className="admin__tabla">
                        <thead>
                            <tr>
                                <th>Mod</th>
                                <th>Juego</th>
                                <th>Usuario</th>
                                <th aria-label="Acciones"></th>
                            </tr>
                        </thead>
                        <tbody>
                            {mods.map((mod) => (
                                <tr key={mod.id_mod}>
                                    <td>
                                        <div className="admin__mod">
                                            <img src={`${ARCHIVOS_URL}/${mod.imagen}`} alt="" />
                                            <p>{mod.nombre}</p>
                                        </div>
                                    </td>
                                    <td>{mod.nombre_juego}</td>
                                    <td>{mod.nombre_usuario}</td>
                                    <td>
                                        <button
                                            className="admin__eliminar"
                                            type="button"
                                            onClick={() => eliminar(mod.id_mod)}
                                        >
                                            Eliminar
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    <div className="admin__tabla-pie">
                        <Paginacion />
                    </div>
                </div>
            </div>
        </>
    )
}

export default PanelMods