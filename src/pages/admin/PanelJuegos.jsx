import { useState, useEffect } from "react"
import { Link } from "wouter"
import api, { ARCHIVOS_URL } from "../../services/api"
import Paginacion from "../../components/Paginacion/Paginacion"
import Barra_usuario from "../../components/barra_usuario/Barra_usuario"
import usePaginacion from "../../hooks/usePaginacion"
import "./Admin.css"

function PanelJuegos() {

  const [juegos, setJuegos] = useState([])
  const [juegoEditando, setJuegoEditando] = useState(null)
  const [nombre, setNombre] = useState("")
  const [portada, setPortada] = useState(null)
  const [icono, setIcono] = useState(null)
  const [encabezado, setEncabezado] = useState(null)
  const { paginaActual, setPaginaActual, totalPaginas, itemsVisibles } = usePaginacion(juegos, 4)

  const cargarJuegos = () => {
    api.get("/juegos")
      .then((res) => setJuegos(res.data.juegos))
      .catch((err) => console.error(err))
  }

  useEffect(() => {
    cargarJuegos()
  }, [])

  const limpiarFormulario = () => {
    setJuegoEditando(null)
    setNombre("")
    setPortada(null)
    setIcono(null)
    setEncabezado(null)
  }

  const seleccionarJuego = (juego) => {
    setJuegoEditando(juego)
    setNombre(juego.nombre)
    setPortada(null)
    setIcono(null)
    setEncabezado(null)
  }

  const MAX = 5 * 1024 * 1024

  const manejarSubida = () => {

    if (juegoEditando) {
      if (!nombre) {
        alert("El nombre no puede estar vacío")
        return
      }

      const formData = new FormData()
      formData.append("nombre", nombre)
      if (portada) {
        formData.append("portada", portada)
      }
      if (icono) {
        formData.append("icono", icono)
      }
      if (encabezado) {
        formData.append("encabezado", encabezado)
      }

      api.put(`/juegos/${juegoEditando.id_juego}`, formData)
        .then(() => {
          alert("Juego actualizado con éxito")
          limpiarFormulario()
          cargarJuegos()
        })
        .catch((err) => {
          alert(err.response?.data?.error || "Error al actualizar el juego, asegurese que el archivo no pese mas de 5MB")
        })
      return
    }

    if (!nombre || !portada || !icono || !encabezado) {
      alert("Completá todos los campos")
      return
    }
    if ([portada, icono, encabezado].some((f) => f.size > MAX)) {
      alert("Cada imagen puede pesar como máximo 5 MB")
      return
    }

    const formData = new FormData()
    formData.append("nombre", nombre)
    formData.append("portada", portada)
    formData.append("icono", icono)
    formData.append("encabezado", encabezado)

    api.post("/juegos", formData)
      .then(() => {
        alert("Juego agregado con éxito")
        setNombre("")
        setPortada(null)
        setIcono(null)
        setEncabezado(null)
        cargarJuegos()
      })
      .catch((err) => {
        alert(err.response?.data?.error || "Error al subir el juego")
      })
  }

  return (
    <>
      <Barra_usuario titulo={"Panel Administrador"} />

      <div className="admin__contenido">
        <nav className="admin__tabs">
          <Link href="/admin" className="admin__tab admin__tab--activa">Juegos</Link>
          <Link href="/admin/mods" className="admin__tab">Mods</Link>
        </nav>

        <div className="admin__cuerpo">
          <section>
            <div className="admin__grilla">
              {itemsVisibles.map((juego) => (
                <div className="admin__juego" key={juego.id_juego}>
                  <img
                    className="admin__portada"
                    src={`${ARCHIVOS_URL}/${juego.portada}`}
                    alt={juego.nombre}
                  />
                  <button className="admin__editar" type="button" onClick={() => seleccionarJuego(juego)}>Editar</button>
                </div>
              ))}
            </div>

            <Paginacion
              paginaActual={paginaActual}
              totalPaginas={totalPaginas}
              cambiarPagina={setPaginaActual}
            />
          </section>

          <form className="admin__panel">
            <h3 className="admin__panel-titulo">
              {juegoEditando && "Editar Juego"}
              {!juegoEditando && "Agregar Juego"}
            </h3>

            <div>
              <label className="admin__etiqueta" htmlFor="juego-nombre">Nombre</label>
              <input
                className="admin__input"
                id="juego-nombre"
                type="text"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
              />
            </div>

            <div>
              <p className="admin__etiqueta">Portada</p>
              <label className="admin__zona">
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setPortada(e.target.files[0])}
                />
                {portada && (
                  <img className="admin__preview" src={URL.createObjectURL(portada)} alt="Vista previa portada" />
                )}
                {!portada && juegoEditando && (
                  <img className="admin__preview" src={`${ARCHIVOS_URL}/${juegoEditando.portada}`} alt="Icono actual" />
                )}
                {!portada && !juegoEditando && (
                  <>
                    <img src="/icons/mas-icon.svg" alt="" />
                    <span>Agregar imagen</span>
                  </>
                )}
              </label>
            </div>

            <div>
              <p className="admin__etiqueta">Icono</p>
              <label className="admin__zona">
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setIcono(e.target.files[0])}
                />
                {icono && (
                  <img className="admin__preview" src={URL.createObjectURL(icono)} alt="Vista previa portada" />
                )}
                {!icono && juegoEditando && (
                  <img className="admin__preview" src={`${ARCHIVOS_URL}/${juegoEditando.icono}`} alt="Icono actual" />
                )}
                {!icono && !juegoEditando && (
                  <>
                    <img src="/icons/mas-icon.svg" alt="" />
                    <span>Agregar imagen</span>
                  </>
                )}
              </label>
            </div>

            <div>
              <p className="admin__etiqueta">Encabezado</p>
              <label className="admin__zona">
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setEncabezado(e.target.files[0])}
                />
                {encabezado && (
                  <img className="admin__preview-hero" src={URL.createObjectURL(encabezado)} alt="Vista previa portada" />
                )}
                {!encabezado && juegoEditando && (
                  <img className="admin__preview-hero" src={`${ARCHIVOS_URL}/${juegoEditando.encabezado}`} alt="Encabezado actual" />
                )}
                {!encabezado && !juegoEditando && (
                  <>
                    <img src="/icons/mas-icon.svg" alt="" />
                    <span>Agregar imagen</span>
                  </>
                )}
              </label>
            </div>

            <button className="admin__subir" type="button" onClick={manejarSubida}>{juegoEditando && "Guardar cambios"}
              {!juegoEditando && "Subir"}</button>
          </form>
        </div>
      </div>
    </>
  )
}

export default PanelJuegos