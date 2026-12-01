import { useState } from 'react'
function Interactivo() {

  const [nombre, setNombre] = useState('')
  const [mensaje, setMensaje] = useState('')

  const generarMensaje = () => {

    if (nombre.trim() === '') {
      setMensaje('Por favor, escribe tu nombre primero.')
    } else {
      setMensaje(
        `¡Feliz Navidad, ${nombre}! Que esta época esté llena de amor, alegría y muchos momentos especiales. 🎄`
      )
    }
  }
  return (
    <div className="pagina-interactiva">

      <h2>Tu mensaje navideño personalizado</h2>

      <p>
        Escribe tu nombre y descubre un mensaje especial
        para esta Navidad.
      </p>

      <div className="tarjeta-interactiva">

        <label>¿Cómo te llamas?</label>

        <input
          type="text"
          placeholder="Escribe tu nombre..."
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />

        <button onClick={generarMensaje}>
          Generar mi mensaje 🎁
        </button>

        {mensaje !== '' && (
          <div className="resultado-mensaje">
            {mensaje}
          </div>
        )}

      </div>

    </div>
  )
}
export default Interactivo
