import { useState, useEffect } from "react"
import api from "../../services/api"
import Tarjeta_mod from "../../components/Tarjeta_mod/Tarjeta_mod"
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

  useEffect(() => {
    api.get("/juegos")
      .then((res) => setJuegos(res.data.juegos))
      .catch((err) => console.error(err))

    api.get("/categorias")
      .then((res) => setCategorias(res.data.categorias))
      .catch((err) => console.error(err))
  }, [])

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
  if (imagenes.length > 0) {
    imagenVista = URL.createObjectURL(imagenes[0])
  }

  let claseZonaGaleria = "subir-mod__zona"
  if (imagenes.length > 0) {
    claseZonaGaleria = "subir-mod__zona subir-mod__zona--con-galeria"
  }

  const manejarSubir = async () => {
    if (
      !nombre ||
      !version ||
      !idJuego ||
      !idCategoria ||
      !descripcionCorta ||
      !descripcionLarga ||
      !archivoMod ||
      !encabezado
    ) {
      alert("Completá todos los campos obligatorios (incluyendo encabezado y archivo)")
      return
    }

    try {
      const formDataMod = new FormData()
      formDataMod.append("nombre", nombre)
      formDataMod.append("version", version)
      formDataMod.append("descripcion_corta", descripcionCorta)
      formDataMod.append("descripcion_larga", descripcionLarga)
      formDataMod.append("id_categoria", idCategoria)
      formDataMod.append("id_juego", idJuego)
      formDataMod.append("archivo", archivoMod)
      formDataMod.append("encabezado", encabezado)

      if (etiquetas.length > 0) {
        formDataMod.append("etiquetas", etiquetas.join(","))
      }

      const resMod = await api.post("/mods", formDataMod)
      const idMod = resMod.data.id_mod

      if (imagenes.length > 0) {
        const formDataImagenes = new FormData()
        imagenes.forEach((archivo) => {
          formDataImagenes.append("imagenes", archivo)
        })

        await api.post(`/mods/${idMod}/imagenes`, formDataImagenes)
      }

      alert("Mod subido correctamente")
    } catch (err) {
      console.error(err)
      alert(err.response?.data?.error || "Error al subir el mod")
    }
  }
  return (
    <>
      <div className="subir-mod__barra">
        <h2 className="subir-mod__usuario">user1014</h2>
        <div className="subir-mod__acciones">
          <button className="subir-mod__cancelar" type="button">Cancelar</button>
          <button className="subir-mod__subir" type="button" onClick={manejarSubir}>
            Subir mod
          </button>
        </div>
      </div>

      <div className="subir-mod__cuerpo">
        <form className="subir-mod__formulario">
          <h2 className="subir-mod__titulo">Subir mod</h2>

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
                Encabezado <span className="subir-mod__opcional">(opcional)</span>
              </p>
              <p className="subir-mod__ayuda">Se muestra como un banner en la parte superior de tu ficha de mod</p>
              <label className="subir-mod__zona">
                <input type="file" accept="image/*" onChange={manejarEncabezado} />
                {!encabezado && (
                  <>
                    <img src="/icons/mas-icon.svg" alt="" />
                    <span>Agregar imagen</span>
                  </>
                )}
                {encabezado && (
                  <img
                    className="subir-mod__preview"
                    src={URL.createObjectURL(encabezado)}
                    alt="Vista previa del encabezado"
                  />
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

              {imagenes.length > 0 && (
                <div className="subir-mod__galeria">
                  {imagenes.map((archivo, indice) => (
                    <div className="subir-mod__galeria-item" key={indice}>
                      <img src={URL.createObjectURL(archivo)} alt={`Imagen ${indice + 1}`} />
                      <button
                        className="subir-mod__galeria-quitar"
                        type="button"
                        onClick={() => quitarImagen(indice)}
                        aria-label="Quitar imagen"
                      >
                        x
                      </button>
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
                {!archivoMod && (
                  <>
                    <img src="/icons/mas-icon.svg" alt="" />
                    <span>Agregar archivo</span>
                  </>
                )}
                {archivoMod && (
                  <div className="subir-mod__archivo-cargado">
                    <span className="subir-mod__archivo-nombre">{archivoMod.name}</span>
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
                        ×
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