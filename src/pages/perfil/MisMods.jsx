import Tarjeta_mod from "../../components/Tarjeta_mod/Tarjeta_mod"
import Paginacion from "../../components/Paginacion/Paginacion"
import { useState, useEffect } from "react"
import { Link } from "wouter"
import api, { ARCHIVOS_URL } from "../../services/api"
import usePaginacion from "../../hooks/usePaginacion"
import Barra_usuario from "../../components/barra_usuario/Barra_usuario"
import "./Perfil.css"

function Perfil() {
    const [mods, setMods] = useState([])
    const { paginaActual, setPaginaActual, totalPaginas, itemsVisibles } = usePaginacion(mods, 8)

    useEffect(() => {
        api.get("/usuarios/mis-mods")
            .then((res) => setMods(res.data.mods))
            .catch((err) => console.error(err))
    }, [])

    return (
        <>
            <Barra_usuario />
            <div className="perfil__contenido">
                <nav className="perfil__tabs">
                    <Link href="/perfil" className="perfil__tab perfil__tab--activa">Mis Mods</Link>
                    <Link href="/perfil/descargados" className="perfil__tab">Descargados</Link>
                </nav>

                <div className="perfil__cabecera">
                    <h2 className="perfil__titulo">Mi contenido</h2>
                    <Link href="/subir"><button className="perfil__subir" type="button">Subir mod</button></Link>
                </div>

                <div className="perfil__grilla">
                    {mods.length === 0 && <p>Todavía no subiste ningún mod.</p>}

                    {itemsVisibles.map((mod) => (
                        <Tarjeta_mod
                            key={mod.id_mod}
                            id={mod.id_mod}
                            imagen={`${ARCHIVOS_URL}/${mod.imagen}`}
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

export default Perfil