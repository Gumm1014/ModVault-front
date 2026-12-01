import "./Tarjeta_mod.css"
import { Link } from "wouter"
function Tarjeta_mod({ id, imagen, titulo, juego, descripcion, likes, descargas }) {
  return (
    <Link href={`/mods/${id}`} className="mod-tarjeta">
      <img className="mod-tarjeta__imagen" src={imagen} alt="" />

      <div className="mod-tarjeta__section">
        <h3 className="mod-tarjeta__titulo">{titulo}</h3>
        <div className="mod-tarjeta__juego">
          <span className="mod-tarjeta__etiqueta">{juego}</span>
        </div>
        <p className="mod-tarjeta__descripcion">{descripcion}</p>
      </div>

      <div className="mod-tarjeta__footer">
        <span className="mod-tarjeta__dato">
          <img src="/like-icon.svg" alt="" />
          {likes}
        </span>
        <span className="mod-tarjeta__dato">
          <img src="/descarga-icon.svg"/>
          {descargas}
        </span>
      </div>
    </Link>
  )
}

export default Tarjeta_mod