import { useState, useEffect } from "react"
import api, { ARCHIVOS_URL, obtenerUsuario } from "../../services/api"
import Tarjeta_mod from "../../components/Tarjeta_mod/Tarjeta_mod"
import { Link, useParams, useLocation } from "wouter"
import "./SubirMod.css"

function SubirMod() {
  const [juegos, setJuegos] = useState([])
  const [categorias, setCategorias] = useState([])
  const [nombre, setNombre] = useState("")
  const [version, setVersion] = useState("")
  const [idJuego, setIdJuego] = useState("")
  const [idCategoria, setIdCategoria] = useState("")
  const [descripcionCorta, setDescripcionCorta] = useState("")
  const [descripcionLarga, setDescripcionLarga] = useState("")
  const [encabezado, setEncabezado] = useState(null)
  const [imagenes, setImagenes] = useState([])
  const [archivoMod, setArchivoMod] = useState(null)
  const [textoEtiqueta, setTextoEtiqueta] = useState("")
  const [etiquetas, setEtiquetas] = useState([])
  const [encabezadoActual, setEncabezadoActual] = useState("")
  const [archivoActual, setArchivoActual] = useState("")
  const [imagenesActuales, setImagenesActuales] = useState([])

  const [location, setLocation] = useLocation()
  const usuario = obtenerUsuario()

  const { id } = useParams()
  useEffect(() => {
    api.get("/juegos")
      .then((res) => setJuegos(res.data.juegos))
      .catch((err) => console.error(err))

    api.get("/categorias")
      .then((res) => setCategorias(res.data.categorias))
      .catch((err) => console.error(err))
  }, [])

  useEffect(() => {
    if (id) {
      api.get(`/mods/${id}`)
        .then((res) => {
          const mod = res.data.mod
          setNombre(mod.nombre)
          setVersion(mod.version)
          setIdJuego(String(mod.id_juego))
          setIdCategoria(String(mod.id_categoria))
          setDescripcionCorta(mod.descripcion_corta)
          setDescripcionLarga(mod.descripcion_larga)
          setEncabezadoActual(mod.encabezado)
          setArchivoActual(mod.archivo)
        })
        .catch((err) => console.error(err))

      api.get(`/mods/${id}/imagenes`)
        .then((res) => {
          setImagenesActuales(res.data.imagenes)
        })
        .catch((err) => console.error(err))

      api.get(`/mods/${id}/etiquetas`)
        .then((res) => {
          setEtiquetas(res.data.etiquetas.map((e) => e.nombre || e))
        })
        .catch((err) => console.error(err))
    }
  }, [id])

  const manejarEncabezado = (e) => {
    const archivo = e.target.files[0]

    if (archivo) {
      setEncabezado(archivo)
    }
  }

  const manejarImagenes = (e) => {
    const seleccionadas = Array.from(e.target.files)

    if (seleccionadas.length > 0) {
      setImagenes([...imagenes, ...seleccionadas])
      e.target.value = ""
    }
  }

  const quitarImagen = (indice) => {
    setImagenes(imagenes.filter((_, i) => i !== indice))
  }

  const borrarImagenActual = async (idImagen) => {
    try {
      await api.delete(`/mods/${id}/imagenes/${idImagen}`)
      setImagenesActuales(imagenesActuales.filter((img) => img.id_imagen !== idImagen))
    } catch (err) {
      console.error(err)
      alert(err.response?.data?.error || "Error al eliminar la imagen")
    }
  }

  const editarImagenActual = async (idImagen, e) => {
    const archivo = e.target.files[0]
    if (!archivo) return

    try {
      const formData = new FormData()
      formData.append("imagen", archivo)

      await api.put(`/mods/${id}/imagenes/${idImagen}`, formData)

      const res = await api.get(`/mods/${id}/imagenes`)
      setImagenesActuales(res.data.imagenes)
      e.target.value = ""
    } catch (err) {
      console.error(err)
      alert(err.response?.data?.error || "Error al editar la imagen")
    }
  }

  const manejarArchivoMod = (e) => {
    const archivo = e.target.files[0]
    if (archivo) {
      setArchivoMod(archivo)
    }
  }

  const agregarEtiqueta = () => {
    const limpia = textoEtiqueta.trim()

    if (limpia && !etiquetas.includes(limpia)) {
      setEtiquetas([...etiquetas, limpia])
      setTextoEtiqueta("")
    }
  }

  const quitarEtiqueta = (etiquetaABorrar) => {
    setEtiquetas(etiquetas.filter((etiqueta) => etiqueta !== etiquetaABorrar))
  }

  // Datos para Tarjeta_mod
  const juegoSeleccionado = juegos.find((j) => String(j.id_juego) === idJuego)
  let nombreJuegoVista = "-"
  if (juegoSeleccionado) {
    nombreJuegoVista = juegoSeleccionado.nombre
  }

  let imagenVista = "/vacio.svg"
  if (imagenesActuales.length > 0) {
    imagenVista = `${ARCHIVOS_URL}/${imagenesActuales[0].ruta}`
  } else if (imagenes.length > 0) {
    imagenVista = URL.createObjectURL(imagenes[0])
  }


  const hayImagenes = imagenesActuales.length > 0 || imagenes.length > 0
  let claseZonaGaleria = "subir-mod__zona"
  if (hayImagenes) {
    claseZonaGaleria = "subir-mod__zona subir-mod__zona--con-galeria"
  }
  // -
  const armarFormDataMod = () => {
    const formData = new FormData()
    formData.append("nombre", nombre)
    formData.append("version", version)
    formData.append("descripcion_corta", descripcionCorta)
    formData.append("descripcion_larga", descripcionLarga)
    formData.append("id_categoria", idCategoria)
    formData.append("id_juego", idJuego)

    if (archivoMod) formData.append("archivo", archivoMod)
    if (encabezado) formData.append("encabezado", encabezado)
    if (id || etiquetas.length > 0) formData.append("etiquetas", etiquetas.join(","))

    return formData
  }

  const subirImagenesNuevas = async (idMod) => {
    if (imagenes.length === 0) return

    const formData = new FormData()
    imagenes.forEach((archivo) => formData.append("imagenes", archivo))
    await api.post(`/mods/${idMod}/imagenes`, formData)
  }

  const manejarSubir = async () => {
    if (!nombre || !version || !idJuego || !idCategoria || !descripcionCorta || !descripcionLarga) {
      alert("Completá todos los campos obligatorios")
      return
    }
    if (!id && (!archivoMod || !encabezado)) {
      alert("Falta subir el encabezado y el archivo del mod")
      return
    }

    try {
      const formDataMod = armarFormDataMod()

      if (id) {
        await api.put(`/mods/${id}`, formDataMod)
        await subirImagenesNuevas(id)
        alert("Mod actualizado correctamente")
        setLocation("/")
      } else {
        const res = await api.post("/mods", formDataMod)
        await subirImagenesNuevas(res.data.id_mod)
        alert("Mod subido correctamente")
        setLocation("/")
      }

    } catch (err) {
      console.error(err)
      alert(err.response?.data?.error || "Error al guardar el mod")
    }
  }

  let vistaEncabezado = ""
  if (encabezado) {
    vistaEncabezado = URL.createObjectURL(encabezado)
  } else if (encabezadoActual) {
    vistaEncabezado = `${ARCHIVOS_URL}/${encabezadoActual}`
  }

  let nombreArchivoVista = ""
  if (archivoMod) {
    nombreArchivoVista = archivoMod.name
  } else if (archivoActual) {
    nombreArchivoVista = archivoActual.split("/").pop()
  }

  return (
    <>
      <div className="subir-mod__barra">
        <h2 className="subir-mod__usuario">{usuario?.nombre}</h2>
        <div className="subir-mod__acciones">
          <Link href="/"><button className="subir-mod__cancelar" type="button">Cancelar</button></Link>
          <button className="subir-mod__subir" type="button" onClick={manejarSubir}>
            {id && "Guardar cambios"}
            {!id && "Subir mod"}
          </button>
        </div>
      </div>

      <div className="subir-mod__cuerpo">
        <form className="subir-mod__formulario">
          <h2 className="subir-mod__titulo">
            {id && "Editar mod"}
            {!id && "Subir mod"}
          </h2>

          <section className="subir-mod__seccion">
            <h3 className="subir-mod__seccion-titulo">Información del mod</h3>

            <div className="subir-mod__fila">
              <div>
                <label className="subir-mod__etiqueta" htmlFor="mod-nombre">Nombre</label>
                <input
                  className="subir-mod__input"
                  id="mod-nombre"
                  type="text"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                />
              </div>
              <div>
                <label className="subir-mod__etiqueta" htmlFor="mod-version">Versión</label>
                <input
                  className="subir-mod__input"
                  id="mod-version"
                  type="text"
                  value={version}
                  onChange={(e) => setVersion(e.target.value)}
                />
              </div>
            </div>

            <div className="subir-mod__fila">
              <div>
                <label className="subir-mod__etiqueta" htmlFor="mod-juego">Juego</label>
                <div className="subir-mod__caja">
                  <select
                    className="subir-mod__select"
                    id="mod-juego"
                    value={idJuego}
                    onChange={(e) => setIdJuego(e.target.value)}
                  >
                    <option value="" disabled hidden></option>
                    {juegos.map((juego) => (
                      <option key={juego.id_juego} value={juego.id_juego}>
                        {juego.nombre}
                      </option>
                    ))}
                  </select>
                  <img className="subir-mod__flecha" src="/flecha-icon.svg" alt="" />
                </div>
              </div>

              <div>
                <label className="subir-mod__etiqueta" htmlFor="mod-categoria">Categoría</label>
                <div className="subir-mod__caja">
                  <select
                    className="subir-mod__select"
                    id="mod-categoria"
                    value={idCategoria}
                    onChange={(e) => setIdCategoria(e.target.value)}
                  >
                    <option value="" disabled hidden></option>
                    {categorias.map((categoria) => (
                      <option key={categoria.id_categoria} value={categoria.id_categoria}>
                        {categoria.nombre}
                      </option>
                    ))}
                  </select>
                  <img className="subir-mod__flecha" src="/flecha-icon.svg" alt="" />
                </div>
              </div>
            </div>

            <div>
              <label className="subir-mod__etiqueta" htmlFor="mod-corta">Descripción corta</label>
              <textarea
                className="subir-mod__texto subir-mod__texto--corta"
                id="mod-corta"
                value={descripcionCorta}
                onChange={(e) => setDescripcionCorta(e.target.value)}
              />
            </div>

            <div>
              <label className="subir-mod__etiqueta" htmlFor="mod-larga">Descripción larga</label>
              <textarea
                className="subir-mod__texto subir-mod__texto--larga"
                id="mod-larga"
                value={descripcionLarga}
                onChange={(e) => setDescripcionLarga(e.target.value)}
              />
            </div>
          </section>

          <section className="subir-mod__seccion">
            <h3 className="subir-mod__seccion-titulo">Imágenes</h3>

            <div>
              <p className="subir-mod__etiqueta">
                Encabezado
              </p>
              <p className="subir-mod__ayuda">Se muestra como un banner en la parte superior de tu ficha de mod</p>
              <label className="subir-mod__zona">
                <input type="file" accept="image/*" onChange={manejarEncabezado} />
                {!vistaEncabezado && (
                  <>
                    <img src="/icons/mas-icon.svg" alt="" />
                    <span>Agregar imagen</span>
                  </>
                )}
                {vistaEncabezado && (
                  <img className="subir-mod__preview" src={vistaEncabezado} alt="Vista previa del encabezado" />
                )}
              </label>
            </div>

            <div>
              <p className="subir-mod__etiqueta">Imágenes</p>
              <p className="subir-mod__ayuda">Se muestra en una galería en tu ficha de mod</p>
              <label className={claseZonaGaleria}>
                <input type="file" accept="image/*" multiple onChange={manejarImagenes} />
                <img src="/icons/mas-icon.svg" alt="" />
                <span>Agregar imagen</span>
              </label>

              {hayImagenes && (
                <div className="subir-mod__galeria">

                  {imagenesActuales.map((img) => (
                    <div className="subir-mod__galeria-item" key={img.id_imagen}>
                      <img src={`${ARCHIVOS_URL}/${img.ruta}`} alt="Imagen del mod" />
                      <div className="subir-mod__galeria-acciones">
                        <label className="subir-mod__galeria-editar" aria-label="Editar imagen">
                          <input
                            type="file"
                            accept="image/*"
                            hidden
                            onChange={(e) => editarImagenActual(img.id_imagen, e)}
                          />
                          ✎
                        </label>
                        <button
                          className="subir-mod__galeria-quitar"
                          type="button"
                          onClick={() => borrarImagenActual(img.id_imagen)}
                          aria-label="Quitar imagen"
                        >
                          x
                        </button>
                      </div>
                    </div>
                  ))}

                  {imagenes.map((archivo, indice) => (
                    <div className="subir-mod__galeria-item" key={indice}>
                      <img src={URL.createObjectURL(archivo)} alt={`Imagen nueva ${indice + 1}`} />
                      <div className="subir-mod__galeria-acciones">
                        <button
                          className="subir-mod__galeria-quitar"
                          type="button"
                          onClick={() => quitarImagen(indice)}
                          aria-label="Quitar imagen"
                        >
                          x
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>

          <section className="subir-mod__seccion">
            <h3 className="subir-mod__seccion-titulo">Archivo y etiquetas</h3>

            <div>
              <p className="subir-mod__etiqueta">Archivo</p>
              <label className="subir-mod__zona">
                <input type="file" onChange={manejarArchivoMod} />
                {!nombreArchivoVista && (
                  <>
                    <img src="/icons/mas-icon.svg" alt="" />
                    <span>Agregar archivo</span>
                  </>
                )}
                {nombreArchivoVista && (
                  <div className="subir-mod__archivo-cargado">
                    <span className="subir-mod__archivo-nombre">{nombreArchivoVista}</span>
                    <span className="subir-mod__reemplazar">Reemplazar archivo</span>
                  </div>
                )}
              </label>
            </div>

            <div>
              {etiquetas.length > 0 && (
                <div className="subir-mod__etiquetas-lista">
                  {etiquetas.map((etiqueta) => (
                    <span className="subir-mod__etiqueta-chip" key={etiqueta}>
                      {etiqueta}
                      <button
                        className="subir-mod__etiqueta-quitar"
                        type="button"
                        onClick={() => quitarEtiqueta(etiqueta)}
                        aria-label={`Quitar ${etiqueta}`}
                      >
                        x
                      </button>
                    </span>
                  ))}
                </div>
              )}

              <label className="subir-mod__etiqueta" htmlFor="mod-etiqueta">Etiqueta</label>

              <div className="subir-mod__caja">
                <input
                  className="subir-mod__input"
                  id="mod-etiqueta"
                  type="text"
                  value={textoEtiqueta}
                  onChange={(e) => setTextoEtiqueta(e.target.value)}
                />
                <button
                  className="subir-mod__agregar"
                  type="button"
                  onClick={agregarEtiqueta}
                  aria-label="Agregar etiqueta"
                >
                  <img src="/icons/arrow-right.svg" alt="" />
                </button>
              </div>
            </div>
          </section>
        </form>

        <aside className="subir-mod__panel">
          <div className="subir-mod__vista">
            <h3 className="subir-mod__vista-titulo">Visualizacion del mod</h3>
            <Tarjeta_mod
              titulo={nombre || "-"}
              juego={nombreJuegoVista}
              descripcion={descripcionCorta || "-"}
              likes={0}
              descargas={0}
              imagen={imagenVista}
            />
          </div>
        </aside>
      </div>
    </>
  )
}

export default SubirMod