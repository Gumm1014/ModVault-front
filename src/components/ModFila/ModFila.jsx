import "./ModFila.css"
import { Link } from "wouter"
function ModFila({ id, imagen, juego, titulo, valor, icono }) {
  return (
    <Link href={`/mods/${id}`} className="mod-fila">
      <img className="mod-fila__imagen" src={imagen} alt="" />

      <div className="mod-fila__info">
        <p className="mod-fila__juego">{juego}</p>
        <h3 className="mod-fila__titulo">{titulo}</h3>
        <span className="mod-fila__dato">
          <img src={icono} alt="" />
          {valor}
        </span>
      </div>
    </Link>
  )
}

export default ModFila