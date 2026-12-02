import { useState, useEffect } from "react"
import { useParams } from "wouter"
import api, { ARCHIVOS_URL } from "../../services/api"
import Tarjeta_mod from "../../components/Tarjeta_mod/Tarjeta_mod"
import Paginacion from "../../components/Paginacion/Paginacion"
import usePaginacion from "../../hooks/usePaginacion"
import "./Catalogo.css"

function Catalogo() {
    const { id } = useParams()
    const [juego, setJuego] = useState(null)
    const [mods, setMods] = useState([])
    const { paginaActual, setPaginaActual, totalPaginas, itemsVisibles } = usePaginacion(mods, 6)

    useEffect(() => {
        if (id) {
            api.get(`/juegos/${id}`)
                .then((res) => setJuego(res.data.juego))
                .catch((err) => console.error(err))

            api.get(`/juegos/${id}/mods`)
                .then((res) => setMods(res.data.mods))
                .catch((err) => console.error(err))
        } else {
            setJuego(null)

            api.get("/mods")
                .then((res) => setMods(res.data.mods))
                .catch((err) => console.error(err))
        }
    }, [id])

    return (
        <>
            {juego && (
                <section className="catalogo-mods__hero">
                    <div className="catalogo-mods__hero-encabezado">
                        <img
                            className="catalogo-mods__hero-imagen"
                            src={`${ARCHIVOS_URL}/${juego.encabezado}`}
                            alt={juego.nombre}
                        />
                        <div className="catalogo-mods__hero-texto">
                            <h2 className="catalogo-mods__hero-titulo">{juego.nombre}</h2>
                            <p className="catalogo-mods__hero-descripcion">
                                – Explora los mods creados por la comunidad para {juego.nombre}
                            </p>
                        </div>
                    </div>
                </section>
            )}

            <div className="catalogo-mods">

                <aside className="catalogo-mods__filtros">
                    <div className="catalogo-mods__bloque-orden">
                        <div className="catalogo-mods__orden-caja">
                            <select className="catalogo-mods__orden">
                                <option>Ordenar: Aleatorio</option>
                                <option>Ordenar: Descargas</option>
                                <option>Ordenar: Likes</option>
                            </select>
                            <img className="catalogo-mods__orden-flecha" src="/flecha-icon.svg" alt="" />
                        </div>
                    </div>

                    <div className="catalogo-mods__bloque-categorias">
                        <h3 className="catalogo-mods__categorias-titulo">Categoría</h3>
                        <div className="catalogo-mods__categorias-lista">
                            <label className="catalogo-mods__opcion"><input type="checkbox" />Audio</label>
                            <label className="catalogo-mods__opcion"><input type="checkbox" />Armas</label>
                            <label className="catalogo-mods__opcion"><input type="checkbox" />Enemigos</label>
                            <label className="catalogo-mods__opcion"><input type="checkbox" />Gameplay</label>
                            <label className="catalogo-mods__opcion"><input type="checkbox" />Outfits</label>
                            <label className="catalogo-mods__opcion"><input type="checkbox" />Texturas</label>
                            <label className="catalogo-mods__opcion"><input type="checkbox" />Personajes</label>
                        </div>
                    </div>
                </aside>

                <div className="catalogo-mods__contenido">
                    <div className="catalogo-mods__grilla">
                        {mods.map((mod) => (
                            <Tarjeta_mod
                                key={mod.id_mod}
                                id={mod.id_mod}
                                imagen={`${ARCHIVOS_URL}/${mod.imagen}`}
                                titulo={mod.nombre}
                                juego={mod.nombre_juego}
                                descripcion={mod.descripcion}
                                likes={mod.likes}
                                descargas={mod.descargas}
                            />
                        ))}
                    </div>

                    <Paginacion
                        paginaActual={paginaActual}
                        totalPaginas={totalPaginas}
                        cambiarPagina={setPaginaActual}
                    />
                </div>

            </div>
        </>
    )
}

export default Catalogo