import "./Home.css"
import Tarjeta_mod from "../../components/Tarjeta_mod/Tarjeta_mod"
import ModFila from "../../components/ModFila/ModFila"
import { Link } from "wouter"
import { useState, useEffect } from "react";
import api from "../../services/api";
import { ARCHIVOS_URL } from "../../services/api";
function Home() {
    const [mods, setMods] = useState([]);
    const [juegos, setJuegos] = useState([]);
    const [modsHero, setModsHero] = useState([])
    const [indiceHero, setIndiceHero] = useState(0)

    useEffect(() => {
        traerMods();
        traerJuegos();
    }, []);

    const traerMods = () => {
        api.get("/mods")
            .then((resp) => {
                setMods(resp.data.mods);
                setModsHero(mezclar(resp.data.mods).slice(0, 6))
            })
            .catch((error) => {
                console.error(error);
            });
    };

    const traerJuegos = () => {
        api.get("/juegos")
            .then((resp) => {
                setJuegos(mezclar(resp.data.juegos).slice(0, 4))
            })
            .catch((error) => {
                console.error(error);
            });
    }

    const masValorados = [...mods].sort((a, b) => b.likes - a.likes).slice(0, 5)
    const masDescargados = [...mods].sort((a, b) => b.descargas - a.descargas).slice(0, 5)
    const mezclar = (lista) => {
        const copia = [...lista]
        copia.sort(() => Math.random() - 0.5)
        return copia
    }
    const modHero = modsHero[indiceHero]


    return (
        <div className="home">
            <section className="hero">
                <div className="hero__contenido">
                    {modHero && (
                        <div className="hero__principal" key={modHero.id_mod}>
                            <Link href={`/mods/${modHero.id_mod}`}>
                                <img src={`${ARCHIVOS_URL}/${modHero.imagen}`} alt="" />
                            </Link>
                            <div className="hero__etiquetas">
                                <span className="hero__etiqueta">{modHero.nombre}</span>
                                <span className="hero__etiqueta">{modHero.nombre_juego}</span>
                            </div>
                        </div>
                    )}

                    <div className="hero__galeria hero__galeria">
                        {modsHero.map((mod, indice) => (
                            <img
                                key={mod.id_mod}
                                src={`${ARCHIVOS_URL}/${mod.imagen}`}
                                className={indice === indiceHero ? "" : "hero__miniatura--apagada"}
                                alt={mod.nombre}
                                onMouseEnter={() => setIndiceHero(indice)}
                            />
                        ))}
                    </div>
                </div>
            </section>
            <section className="seccion--juegos">
                <div className="juegos__text">
                    <h2>Juegos</h2>
                    <Link href="/juegos"><div className="flecha--text">
                        <p>Ver todos los juegos</p>
                        <img src="./flecha.svg" alt="" />
                    </div></Link>
                </div>

                <div className="contenido--juego">
                    {juegos.map((juego) => (
                        <Link key={juego.id_juego} href={`/juegos/${juego.id_juego}`}>
                            <img src={`${ARCHIVOS_URL}/${juego.portada}`} alt={juego.nombre} />
                        </Link>
                    ))}
                </div>

            </section>

            <section className="catalogo--mods">
                <div className="catalogo--mods__titulo">
                    <h2>Mods</h2>
                </div>

                <div className="listado--mods">
                    {mods.map((mod) => (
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

            </section>

            <section className="rankings">
                <div className="rankings__contenedor">

                    <div className="rankings__columna">

                        <h2 className="rankings__titulo">Mods más valorados</h2>
                        <div className="rankings__lista">
                            {masValorados.map((mod) => (
                                <ModFila
                                    key={mod.id_mod}
                                    id={mod.id_mod}
                                    imagen={`${ARCHIVOS_URL}/${mod.imagen}`}
                                    juego={mod.nombre_juego}
                                    titulo={mod.nombre}
                                    valor={mod.likes}
                                    icono="/like-icon.svg"
                                />
                            ))}
                        </div>
                    </div>

                    <div className="rankings__columna">
                        <h2 className="rankings__titulo">Mods más descargados</h2>
                        <div className="rankings__lista">
                            {masDescargados.map((mod) => (
                                <ModFila
                                    key={mod.id_mod}
                                    id={mod.id_mod}
                                    imagen={`${ARCHIVOS_URL}/${mod.imagen}`}
                                    juego={mod.nombre_juego}
                                    titulo={mod.nombre}
                                    valor={mod.descargas}
                                    icono="/descarga-icon.svg"
                                />
                            ))}
                        </div>
                    </div>

                </div>
            </section>
        </div>
    )
}

export default Home
