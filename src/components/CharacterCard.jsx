import { formatStatus } from '../utils/formatStatus.js'

function CharacterCard({ character }) {
  return (
    <article className="card">
      <img src={character.image} alt={character.name} />
      <h3>{character.name}</h3>
      <p>Статус: {formatStatus(character.status)}</p>
      <p>Вид: {character.species}</p>
    </article>
  )
}

export default CharacterCard