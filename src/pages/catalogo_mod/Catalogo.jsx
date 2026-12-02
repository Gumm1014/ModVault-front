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
    const [orden, setOrden] = useState("Por defecto")
    const [categorias, setCategorias] = useState([])
    const [categoriasElegidas, setCategoriasElegidas] = useState([])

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

    useEffect(() => {
        api.get("/categorias")
            .then((res) => setCategorias(res.data.categorias))
            .catch((err) => console.error(err))
    }, [])

    let modsFiltrados = mods
    if (categoriasElegidas.length > 0) {
        modsFiltrados = mods.filter((mod) => categoriasElegidas.includes(mod.id_categoria))
    }

    const modsOrdenados = [...modsFiltrados]
    if (orden === "descargas") {
        modsOrdenados.sort((a, b) => b.descargas - a.descargas)
    }
    if (orden === "likes") {
        modsOrdenados.sort((a, b) => b.likes - a.likes)
    }

    const { paginaActual, setPaginaActual, totalPaginas, itemsVisibles } = usePaginacion(modsOrdenados, 6)

    const cambiarCategoria = (idCategoria) => {
        if (categoriasElegidas.includes(idCategoria)) {
            setCategoriasElegidas(categoriasElegidas.filter((c) => c !== idCategoria))
        } else {
            setCategoriasElegidas([...categoriasElegidas, idCategoria])
        }
        setPaginaActual(1)
    }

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
                                - Explora los mods creados por la comunidad para {juego.nombre}
                            </p>
                        </div>
                    </div>
                </section>
            )}

            <div className="catalogo-mods">

                <aside className="catalogo-mods__filtros">
                    <div className="catalogo-mods__bloque-orden">
                        <div className="catalogo-mods__orden-caja">
                            <select
                                className="catalogo-mods__orden"
                                value={orden}
                                onChange={(e) => {
                                    setOrden(e.target.value)
                                    setPaginaActual(1)
                                }}
                            >
                                <option value="Por defecto">Ordenar: Por defecto</option>
                                <option value="descargas">Ordenar: Descargas</option>
                                <option value="likes">Ordenar: Likes</option>
                            </select>
                            <img className="catalogo-mods__orden-flecha" src="/flecha-icon.svg" alt="" />
                        </div>
                    </div>

                    <div className="catalogo-mods__bloque-categorias">
                        <h3 className="catalogo-mods__categorias-titulo">Categoría</h3>
                        <div className="catalogo-mods__categorias-lista">
                            {categorias.map((cat) => (
                                <label key={cat.id_categoria} className="catalogo-mods__opcion">
                                    <input
                                        type="checkbox"
                                        checked={categoriasElegidas.includes(cat.id_categoria)}
                                        onChange={() => cambiarCategoria(cat.id_categoria)}
                                    />
                                    {cat.nombre}
                                </label>
                            ))}
                        </div>
                    </div>
                </aside>

                <div className="catalogo-mods__contenido">
                    <div className="catalogo-mods__grilla">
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
                        cambiarPagina={setPaginaActual}
                    />
                </div>

            </div>
        </>
    )
}

export default Catalogo