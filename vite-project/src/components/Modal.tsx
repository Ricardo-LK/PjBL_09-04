import "../styles/Modal.css"

interface Pokemon {
  id: number;
  national_dex_number: number;
  name: string;
  hp: number;
  attack: number;
  defense: number;
  sp_attack: number;
  sp_defense: number;
  speed: number;
  total: number;
  height_m: number;
  weight_kg: number;
  description: string;
  generation: number;
  is_legendary: boolean;
  is_mythical: boolean;
  base_happiness: number;
  capture_rate: number;
  ability: string;
}

interface ModalProps {
  pokemon: Pokemon;
}

export default function Modal({ pokemon }: ModalProps) {
  return (
    <div className="modal">
      <h2>#{pokemon.national_dex_number} — {pokemon.name}</h2>

      {(pokemon.is_legendary || pokemon.is_mythical) ? (
        <div className="badges">
          {pokemon.is_legendary ? <span className="badge legendary">⭐ Legendary</span> : null}
          {pokemon.is_mythical  ? <span className="badge mythical">✨ Mythical</span>  : null}
        </div>
      ) : null}

      <p className="description">"{pokemon.description}"</p>

      <div className="modal-section">
        <h3>Stats</h3>
        <table>
          <tbody>
            <tr><td><strong>HP</strong></td><td>{pokemon.hp}</td></tr>
            <tr><td><strong>Attack</strong></td><td>{pokemon.attack}</td></tr>
            <tr><td><strong>Defense</strong></td><td>{pokemon.defense}</td></tr>
            <tr><td><strong>Sp. Attack</strong></td><td>{pokemon.sp_attack}</td></tr>
            <tr><td><strong>Sp. Defense</strong></td><td>{pokemon.sp_defense}</td></tr>
            <tr><td><strong>Speed</strong></td><td>{pokemon.speed}</td></tr>
            <tr><td><strong>Total</strong></td><td>{pokemon.total}</td></tr>
          </tbody>
        </table>
      </div>

      <div className="modal-section">
        <h3>Info</h3>
        <table>
          <tbody>
            <tr><td><strong>Ability</strong></td><td>{pokemon.ability}</td></tr>
            <tr><td><strong>Generation</strong></td><td>{pokemon.generation}</td></tr>
            <tr><td><strong>Height</strong></td><td>{pokemon.height_m}m</td></tr>
            <tr><td><strong>Weight</strong></td><td>{pokemon.weight_kg}kg</td></tr>
            <tr><td><strong>Capture Rate</strong></td><td>{pokemon.capture_rate}</td></tr>
            <tr><td><strong>Base Happiness</strong></td><td>{pokemon.base_happiness}</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}