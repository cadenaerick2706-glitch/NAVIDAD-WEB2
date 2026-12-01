function Tradiciones() {
  const tradiciones = [
    {
      icono: '🎄',
      titulo: 'Armar el árbol navideño',
      descripcion: 'Decorar el árbol con luces, esferas y adornos es una de las actividades más esperadas. Cada detalle ayuda a llenar el hogar de espíritu navideño.'
    },
    {
      icono: '⭐',
      titulo: 'El nacimiento',
      descripcion: 'Representar el nacimiento de Jesús mediante un pesebre es una tradición que recuerda el verdadero significado de la Navidad.'
    },
    {
      icono: '🎶',
      titulo: 'Villancicos',
      descripcion: 'Las canciones navideñas llenan de alegría los hogares y acompañan las reuniones familiares durante esta época especial.'
    },
    {
      icono: '🍽️',
      titulo: 'La cena navideña',
      descripcion: 'Reunirse alrededor de la mesa para compartir alimentos y buenos momentos es una de las costumbres más especiales.'
    },
    {
      icono: '🎁',
      titulo: 'Intercambio de regalos',
      descripcion: 'Los regalos son una forma de demostrar cariño, agradecimiento y generosidad hacia las personas que queremos.'
    },
    {
      icono: '❤️',
      titulo: 'Compartir en familia',
      descripcion: 'La Navidad es una oportunidad para reencontrarnos, fortalecer nuestros lazos y crear recuerdos inolvidables.'
    }
  ]

  return (
    <div className="pagina-tradiciones">

      <section className="tradiciones-portada">
        <span>✦ UNA ÉPOCA ESPECIAL ✦</span>

        <h2>Tradiciones Navideñas</h2>

        <p>
          Costumbres, recuerdos y momentos que hacen
          de la Navidad una celebración inolvidable.
        </p>
      </section>

      <section className="tradiciones-contenido">

        <h3>La magia de nuestras costumbres</h3>

        <p className="introduccion-tradiciones">
          La Navidad reúne diferentes tradiciones que
          transmiten alegría, unión, esperanza y amor.
          Cada familia tiene una manera especial de celebrarla.
        </p>

        <div className="grid-tradiciones">

          {tradiciones.map((tradicion, indice) => (
            <article className="tradicion-card" key={indice}>

              <div className="tradicion-icono">
                {tradicion.icono}
              </div>

              <h4>{tradicion.titulo}</h4>

              <p>{tradicion.descripcion}</p>

            </article>
          ))}

        </div>

      </section>

      <section className="frase-navidad">
        <span>❝</span>

        <h3>
          La Navidad no se trata de lo que encontramos
          debajo del árbol, sino de las personas que
          tenemos alrededor.
        </h3>

        <p>¡Que nunca falte la alegría de compartir!</p>
      </section>

    </div>
  )
}
export default Tradiciones
