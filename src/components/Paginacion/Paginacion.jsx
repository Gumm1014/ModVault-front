import "./Paginacion.css"

function Paginacion({ paginaActual, totalPaginas, cambiarPagina }) {
  if (totalPaginas <= 1) {
    return null
  }

  const paginas = []
  for (let i = 1; i <= totalPaginas; i++) {
    paginas.push(i)
  }

  const irAnterior = () => {
    cambiarPagina(paginaActual - 1)
  }

  const irSiguiente = () => {
    cambiarPagina(paginaActual + 1)
  }

  return (
    <nav className="paginacion">
      <button
        type="button"
        className="paginacion__flecha"
        onClick={irAnterior}
        disabled={paginaActual === 1}
      >
        <img src="/flecha-icon.svg" alt="Anterior" />
      </button>

      {paginas.map((num) => {
        let clase = "paginacion__pagina"
        if (num === paginaActual) {
          clase = "paginacion__pagina paginacion__pagina--activa"
        }

        return (
          <button
            type="button"
            key={num}
            className={clase}
            onClick={() => cambiarPagina(num)}
          >
            {num}
          </button>
        )
      })}

      <button
        type="button"
        className="paginacion__flecha paginacion__flecha--derecha"
        onClick={irSiguiente}
        disabled={paginaActual === totalPaginas}
      >
        <img src="/flecha-icon.svg" alt="Siguiente" />
      </button>
    </nav>
  )
}

export default Paginacion