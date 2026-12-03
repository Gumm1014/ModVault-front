import "./DetalleMod.css"
import { useState, useEffect } from "react"
import { useParams, useLocation } from "wouter"
import api, { ARCHIVOS_URL } from "../../services/api"
import { obtenerUsuario } from "../../services/api";
import { Link } from "wouter";
function DetalleMod() {
    const { id } = useParams()

    const [mod, setMod] = useState(null)
    const [etiquetas, setEtiquetas] = useState([])
    const [imagenes, setImagenes] = useState([])
    const [imagenAmpliada, setImagenAmpliada] = useState(null)
    const usuario = obtenerUsuario()
    const [location, setLocation] = useLocation()
    const [avisoLike, setAvisoLike] = useState("")

    const cargarImagenes = () => {
        api.get(`/mods/${id}/imagenes`)
            .then((res) => {
                setImagenes(res.data.imagenes)
            })
            .catch((err) => console.error(err))
    }

    const cargarEtiquetas = () => {
        api.get(`/mods/${id}/etiquetas`)
            .then((res) => {
                setEtiquetas(res.data.etiquetas)
            })
            .catch((err) => console.error(err))
    }

    useEffect(() => {
        api.get(`/mods/${id}`)
            .then((res) => {
                setMod(res.data.mod)
            })
            .catch((err) => console.error(err))

        cargarImagenes()
        cargarEtiquetas()
    }, [id])

    if (!mod) {
        return <p>Cargando mod...</p>
    }

    const manejarDescarga = () => {
        if (!usuario) {
            alert("Se requiere iniciar sesion para descargar el mod")
            setLocation("/login")
            return
        }

        api.get(`/mods/${id}/descargar`, { responseType: "blob" })
            .then((res) => {
                const url = window.URL.createObjectURL(res.data)
                const enlace = document.createElement("a")
                enlace.href = url
                enlace.download = `${mod.nombre}.${mod.archivo.split(".").pop()}`
                enlace.click()
                window.URL.revokeObjectURL(url)
            })
            .catch((err) => {
                alert(err.response?.status)
            })
    }

    const manejarLike = () => {
        if (!usuario) {
            alert("Se requiere iniciar sesión para dar me gusta")
            setLocation("/login")
            return
        }

        api.post(`/mods/${id}/like`)
            .then((res) => {
                setMod({ ...mod, likes: res.data.likes })
                if (res.data.le_gusta) {
                    setAvisoLike("¡Te gusta!")
                } else {
                    setAvisoLike("Quitado")
                }
                setTimeout(() => setAvisoLike(""), 2000)
            })
            .catch((err) => console.error(err))
    }

    const manejarEliminar = () => {
        const confirmar = window.confirm("¿Seguro que querés eliminar este mod?")
        if (!confirmar) return

        api.delete(`/mods/${id}`)
            .then(() => {
                alert("Mod eliminado")
                setLocation("/")
            })
            .catch((err) => {
                console.error(err)
                alert(err.response?.data?.error || "Error al eliminar el mod")
            })
    }

    return (
        <>
            <section className="ficha-mod__hero">
                <div className="ficha-mod__hero-encabezado">
                    <img
                        className="ficha-mod__hero-imagen"
                        src={`${ARCHIVOS_URL}/${mod.encabezado}`}
                        alt={mod.nombre}
                    />
                    <div className="ficha-mod__hero-texto">
                        <h2 className="ficha-mod__hero-titulo">{mod.nombre}</h2>
                        <div className="ficha-mod__hero-datos">
                            <span className="ficha-mod__hero-dato">
                                <button type="button" onClick={manejarLike} className="ficha-mod__boton-icono" title="Dar me gusta" >
                                    <img src="/like-icon.svg" alt="Me gusta" />
                                </button>
                                {mod.likes} Me gustas
                                {avisoLike && <span className="ficha-mod__aviso-like">{avisoLike}</span>}
                            </span>

                            <span className="ficha-mod__hero-dato">
                                <img src="/descarga-icon.svg" alt="" />{mod.descargas} Descargas
                            </span>
                        </div>
                    </div>
                </div>
            </section>

            <section className="ficha-mod__galeria">
                <div className="ficha-mod__galeria-lista">
                    {imagenes.map((img) => (
                        <img key={img.id_imagen} src={`${ARCHIVOS_URL}/${img.ruta}`} alt={img.ruta} onClick={() => setImagenAmpliada(`${ARCHIVOS_URL}/${img.ruta}`)} />
                    ))}
                </div>
            </section>

            <section className="ficha-mod__contenido">
                <div className="ficha-mod__sobre">
                    <h2 className="ficha-mod__sobre-titulo">Sobre este mod</h2>
                    <p className="ficha-mod__descripcion-corta">{mod.descripcion_corta}</p>
                    <p className="ficha-mod__descripcion-larga">{mod.descripcion_larga}</p>
                </div>

                <aside className="ficha-mod__info">
                    <div className="ficha-mod__fila">
                        <div>
                            <h3 className="ficha-mod__dato-titulo">Creador</h3>
                            <p className="ficha-mod__dato-valor">{mod.nombre_usuario}</p>
                        </div>
                        <div>
                            <h3 className="ficha-mod__dato-titulo">Categoría</h3>
                            <p className="ficha-mod__dato-valor">{mod.nombre_categoria}</p>
                        </div>
                    </div>

                    <div>
                        <h3 className="ficha-mod__dato-titulo">Fecha de subida</h3>
                        <p className="ficha-mod__dato-valor">{new Date(mod.fecha_subida).toLocaleDateString("es-AR")}</p>
                    </div>

                    <div>
                        <h3 className="ficha-mod__dato-titulo">Etiquetas</h3>
                        <div className="ficha-mod__etiquetas">
                            {etiquetas.map((etiqueta) => (
                                <span key={etiqueta.id_etiqueta} className="ficha-mod__etiqueta">
                                    {etiqueta.nombre}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="ficha-mod__descarga">
                        <p className="ficha-mod__dato-valor">Versión: {mod.version}</p>
                        <button className="ficha-mod__boton" onClick={manejarDescarga}>
                            <img src="/descarga-icon1.svg" alt="" />Descargar
                        </button>
                    </div>

                    {usuario?.id === mod.id_usuario && (
                        <div className="ficha-mod__acciones-propietario">
                            <hr className="ficha-mod__separador" />
                            <Link href={`/editar-mod/${id}`} className="ficha-mod__boton ficha-mod__boton--secundario" ficha-mod__boton--ancho>
                                Editar
                            </Link>
                            <button type="button" onClick={manejarEliminar} className="ficha-mod__boton ficha-mod__boton--peligro ficha-mod__boton--ancho">
                                Eliminar
                            </button>
                        </div>
                    )}
                </aside>
            </section>

            {imagenAmpliada && (
                <div className="modal-imagen" onClick={() => setImagenAmpliada(null)}>
                    <img
                        src={imagenAmpliada}
                        alt=""
                        onClick={(e) => e.stopPropagation()}
                    />
                </div>
            )}
        </>
    )
}

export default DetalleMod