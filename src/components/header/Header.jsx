import "./Header.css"
import { Link, useLocation } from "wouter"
import api, { obtenerUsuario, ARCHIVOS_URL } from "../../services/api";
import { useState, useEffect } from "react";

function Header() {
  useLocation()
  const usuario = obtenerUsuario()
  const [texto, setTexto] = useState("")
  const [juegos, setJuegos] = useState([])
  const [mods, setMods] = useState([])
  const [abierto, setAbierto] = useState(false)
  // --------
  const [menuAbierto, setMenuAbierto] = useState(false)
  const [busquedaAbierta, setBusquedaAbierta] = useState(false)

  useEffect(() => {
    const limpio = texto.trim()

    if (limpio) {
      api.get("/buscar", { params: { texto: limpio } })
        .then((res) => {
          setJuegos(res.data.juegos || [])
          setMods(res.data.mods || [])
          setAbierto(true)
        })
        .catch((err) => console.error(err))
    } else {
      setJuegos([])
      setMods([])
      setAbierto(false)
    }
    
  }, [texto])

  return (
    <header className={`header ${busquedaAbierta ? "header--buscando" : ""}`}>

      <div className="logo">
        <img src="/logo.png" alt="" />
        <Link href="/"><h1><span>Mod</span> Vault</h1></Link>
      </div>

      <button className="hamburguesa" onClick={() => setMenuAbierto((prev) => !prev)}>☰</button>

      <div className={`menu ${menuAbierto ? "abierto" : ""}`}>
        <div className="nav">
          <Link href="/juegos"><p>Juegos</p></Link>
          <span className="separador"></span>
          <Link href="/mods"><p>Mods</p></Link>
        </div>

        {!usuario && (
          <div className="btn-login-register">
            <Link href="/registro"><button className="btn-register">Registrarse</button></Link>
            <Link href="/login"><button className="btn-login">Iniciar Sesión</button></Link>
          </div>
        )}
      </div>

      {usuario && (
        <Link
          href={usuario.rol === "admin" ? "/admin" : "/perfil"}
          className="usuario-header"
        >
          <div className="usuario-header__avatar">
            <img src="/icons/perfil-icon.png" alt="" />
          </div>
          <p className="usuario-header__nombre">{usuario.nombre}</p>
        </Link>
      )}


      <button type="button" className="btn-cerrar-busqueda"
        onClick={() => {
          setTexto("")
          setBusquedaAbierta(false)
        }}
      >
        <img src="/flecha.svg" alt="" />
      </button>

      <div className="barra-busqueda">
        <img src="/lupa-icon.svg" onClick={() => setBusquedaAbierta(true)} alt="" />
        <input
          id="busqueda"
          type="text"
          placeholder="Buscar..."
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          onFocus={() => {
            setBusquedaAbierta(true)
            if (texto.trim()) setAbierto(true)
          }}
        />
      </div>

      {abierto && texto.trim() && (
        <div className="resultados">
          <div
            className="resultados__fondo"
            onClick={() => setAbierto(false)}
          ></div>

          <div className="resultados__panel">
            <section className="resultados__juegos">
              <h3 className="resultados__titulo">Juegos</h3>
              <div className="resultados__juegos-lista">
                {juegos.length === 0 && <p>Sin juegos encontrados.</p>}

                {juegos.map((juego) => (
                  <Link
                    key={juego.id_juego}
                    href={`/juegos/${juego.id_juego}`}
                    className="resultados__juego"
                    onClick={() => setAbierto(false)}
                  >
                    <img
                      src={`${ARCHIVOS_URL}/${juego.icono}`}
                      alt={juego.nombre}
                    />
                    <p>{juego.nombre}</p>
                  </Link>
                ))}
              </div>
            </section>

            <section className="resultados__mods">
              <h3 className="resultados__titulo">Mods</h3>
              <div className="resultados__mods-lista">
                {mods.length === 0 && <p>Sin mods encontrados.</p>}

                {mods.map((mod) => (
                  <Link
                    key={mod.id_mod}
                    href={`/mods/${mod.id_mod}`}
                    className="resultados__mod"
                    onClick={() => setAbierto(false)}
                  >
                    <img
                      src={mod.imagen ? `${ARCHIVOS_URL}/${mod.imagen}` : "/vacio.svg"}
                      alt={mod.nombre}
                    />
                    <div className="resultados__mod-info">
                      <p className="resultados__mod-juego">{mod.nombre_juego}</p>
                      <p className="resultados__mod-titulo">{mod.nombre}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          </div>
        </div>
      )}
    </header>
  )
}

export default Header