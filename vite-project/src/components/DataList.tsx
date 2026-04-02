import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../styles/DataList.css'
import Card from './Card'
import Modal from './Modal'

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

function DataList() {
  const [pokemons, setPokemons]           = useState<Pokemon[]>([])
  const [modalIsOpen, setModalIsOpen]     = useState(false)
  const [selectedPokemon, setSelectedPokemon] = useState<Pokemon | null>(null)
  const navigate = useNavigate()

  useEffect(() => { fetchData() }, [])

  function fetchData() {
    fetch("http://localhost:3000/api/pokemons")
      .then(res => res.json())
      .then(data => setPokemons(data))
      .catch(err => console.error(err))
  }

  function cardClickEvent(pokemon: Pokemon) {
    if (pokemon.id === selectedPokemon?.id) {
      setModalIsOpen(!modalIsOpen)
    } else {
      setSelectedPokemon(pokemon)
      setModalIsOpen(true)
    }
  }

  function handleDelete(id: number) {
    if (!confirm('Deletar este Pokémon?')) return

    fetch(`http://localhost:3000/api/pokemons/${id}`, { method: 'DELETE' })
      .then(() => setPokemons(pokemons.filter(p => p.id !== id)))
      .catch(err => console.error(err))
  }

  return (
    <div className="containerDataList">
      <div className="dataListHeader">
        <h2>Pokédex</h2>
        <button className="btnAdd" onClick={() => navigate('/new')}>
          + Add Pokémon
        </button>
      </div>

      <div className="pokemonGrid">
        {pokemons.map((pokemon) => (
          <div key={pokemon.id}>
            <Card onClickCard={cardClickEvent} pokemon={pokemon} />

            <div className="cardActions">
              <button className="btnEdit"   onClick={() => navigate(`/edit/${pokemon.id}`)}>Edit</button>
              <button className="btnDelete" onClick={() => handleDelete(pokemon.id)}>Delete</button>
            </div>

            {modalIsOpen && selectedPokemon?.id === pokemon.id && (
              <div className="containerModal">
                <Modal pokemon={selectedPokemon} />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default DataList