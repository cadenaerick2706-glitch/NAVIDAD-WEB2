function Card({ imagen, titulo, descripcion }) {
    return (
        <div className="card-navidad">
            <img src={imagen} alt={titulo} />

            <div className="card-contenido">
                <h3>{titulo}</h3>
                <p>{descripcion}</p>
            </div>
        </div>
    )
}
export default Card
