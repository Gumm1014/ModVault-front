import "./Juego.css"
import Paginacion from "../../components/Paginacion/Paginacion"
import { useState, useEffect } from "react"
import api, { ARCHIVOS_URL } from "../../services/api"
import usePaginacion from "../../hooks/usePaginacion"
import { Link } from "wouter"
function Juegos() {
    const [juegos, setJuegos] = useState([]);
    const { paginaActual, setPaginaActual, totalPaginas, itemsVisibles } = usePaginacion(juegos, 12)

    const cargarJuegos = () => {
        api.get("/juegos")
            .then((res) => (
                setJuegos(res.data.juegos)))
            .catch((err) => console.error(err))
    };

    useEffect(() => {
        cargarJuegos()
    }, [])

    return (
        <div className="catalogo">
            
            <section className="catalogo__juegos">
                <h2 className="catalogo__titulo">Todos los juegos</h2>
                <p className="catalogo__subtitulo">Elige uno entre todos los juegos para poder moddear</p>

                <div className="catalogo__juegos--grilla">
                    {itemsVisibles.map((juego) => (
                        <Link href={`/juegos/${juego.id_juego}`}><img key={juego.id_juego} src={`${ARCHIVOS_URL}/${juego.portada}`} alt={juego.nombre} /></Link>
                    ))}
                </div>

                <Paginacion
                    paginaActual={paginaActual}
                    totalPaginas={totalPaginas}
                    cambiarPagina={setPaginaActual}
                />

            </section>
        </div>
    )
}

export default Juegos