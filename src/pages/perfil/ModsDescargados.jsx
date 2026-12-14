import Tarjeta_mod from "../../components/Tarjeta_mod/Tarjeta_mod"
import Paginacion from "../../components/Paginacion/Paginacion"
import { useState, useEffect } from "react"
import { Link } from "wouter"
import api, { ARCHIVOS_URL } from "../../services/api"
import usePaginacion from "../../hooks/usePaginacion"
import Barra_usuario from "../../components/barra_usuario/Barra_usuario"
import "./Perfil.css"

function Descargados() {
    const [mods, setMods] = useState([])
    const { paginaActual, setPaginaActual, totalPaginas, itemsVisibles } = usePaginacion(mods, 8)

    useEffect(() => {
        api.get("/usuarios/mis-descargas")
            .then((res) => setMods(res.data.mods))
            .catch((err) => console.error(err))
    }, [])

    return (
        <>
            <Barra_usuario />
            <div className="perfil__contenido">
                <nav className="perfil__tabs">
                    <Link href="/perfil" className="perfil__tab">Mis Mods</Link>
                    <Link href="/perfil/descargados" className="perfil__tab perfil__tab--activa">Descargados</Link>
                </nav>

                <div className="perfil__cabecera">
                    <h2 className="perfil__titulo">Mis descargas</h2>
                </div>

                <div className="perfil__grilla">
                    {mods.length === 0 && <p>Todavía no descargaste ningún mod.</p>}

                    {itemsVisibles.map((mod) => (
                        <Tarjeta_mod
                            key={mod.id_mod}
                            id={mod.id_mod}
                            imagen={mod.imagen ? `${ARCHIVOS_URL}/${mod.imagen}` : "/vacio.svg"}
                            titulo={mod.nombre}
                            juego={mod.nombre_juego}
                            descripcion={mod.descripcion_corta}
                            likes={mod.likes}
                            descargas={mod.descargas}
                        />
                    ))}
                </div>

                <Paginacion
                    paginaActual={paginaActual}
                    totalPaginas={totalPaginas}
                    onCambiarPagina={setPaginaActual}
                />
            </div>
        </>
    )
}

export default Descargados