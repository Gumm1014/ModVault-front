import { useState } from "react"

function usePaginacion(lista, porPagina) {
  const [paginaActual, setPaginaActual] = useState(1)

  const totalPaginas = Math.ceil(lista.length / porPagina)
  const inicio = (paginaActual - 1) * porPagina
  const itemsVisibles = lista.slice(inicio, inicio + porPagina)

  return { paginaActual, setPaginaActual, totalPaginas, itemsVisibles }
}

export default usePaginacion