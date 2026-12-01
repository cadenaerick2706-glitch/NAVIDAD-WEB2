import Card from '../components/Card'
import arbol from '../assets/imagenes/arbol.jpg'
import familia from '../assets/imagenes/familia.jpg'

function Inicio() {
    return (
        <div className="inicio">

            <section className="bienvenida">
                <h2>¡La magia de la Navidad ha llegado!</h2>

                <p>
                    Descubre la alegría de esta hermosa época del año,
                    llena de amor, unión, esperanza y momentos especiales.
                </p>
            </section>

            <section className="tarjetas">

                <Card
                    imagen={arbol}
                    titulo="Tradición y decoración"
                    descripcion="Decorar nuestro hogar y preparar el árbol
          navideño son algunas de las tradiciones que llenan
          de alegría esta temporada."
                />

                <Card
                    imagen={familia}
                    titulo="Compartir en familia"
                    descripcion="La Navidad es una oportunidad para reunirnos,
          compartir momentos especiales y demostrar nuestro cariño."
                />

            </section>

        </div>
    )
}
export default Inicio
