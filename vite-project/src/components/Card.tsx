import '../styles/Card.css';

function Card(props) {
  const pokemon = props.pokemon;

  return (
    <div className="containerCard" onClick={() => props.onClickCard(pokemon)}>
      <h2>#{pokemon.national_dex_number} {pokemon.name}</h2>

      <div className="stats">
        <span><strong>HP:</strong> {pokemon.hp}</span>
        <span><strong>Attack:</strong> {pokemon.attack}</span>
        <span><strong>Defense:</strong> {pokemon.defense}</span>
        <span><strong>Sp. Atk:</strong> {pokemon.sp_attack}</span>
        <span><strong>Sp. Def:</strong> {pokemon.sp_defense}</span>
        <span><strong>Speed:</strong> {pokemon.speed}</span>
        <span><strong>Total:</strong> {pokemon.total}</span>
      </div>

      <div className="info">
        <span><strong>Ability:</strong> {pokemon.ability}</span>
        <span><strong>Generation:</strong> {pokemon.generation}</span>
        <span><strong>Height:</strong> {pokemon.height_m}m</span>
        <span><strong>Weight:</strong> {pokemon.weight_kg}kg</span>
      </div>

      {(pokemon.is_legendary || pokemon.is_mythical) ? (
        <div className="badges">
          {pokemon.is_legendary ? <span className="badge legendary">⭐ Legendary</span> : null}
          {pokemon.is_mythical  ? <span className="badge mythical">✨ Mythical</span>  : null}
        </div>
      ) : null}

      <p className="description">Description: {pokemon.description}</p>
    </div>
  );
}

export default Card;