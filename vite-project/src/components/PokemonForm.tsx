import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import '../styles/PokemonForm.css'

const empty = {
  national_dex_number: '',
  name: '',
  hp: '', attack: '', defense: '',
  sp_attack: '', sp_defense: '', speed: '',
  height_m: '', weight_kg: '',
  description: '',
  generation: '',
  is_legendary: false,
  is_mythical: false,
  base_happiness: '',
  capture_rate: '',
  ability: '',
}

function PokemonForm() {
    const [form, setForm] = useState(empty)
    const navigate = useNavigate()
    const { id } = useParams()
    const isEdit = !!id

    useEffect(() => {
    if (isEdit) {
        fetch(`http://localhost:3000/api/pokemons/${id}`)
        .then(res => res.json())
        .then(data => setForm(data))
        .catch(err => console.error(err))
    }
    }, [id])

    function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value, type } = e.target
    const checked = (e.target as HTMLInputElement).checked

    if (name === 'is_legendary' && checked) {
        setForm(prev => ({ ...prev, is_legendary: true, is_mythical: false }))
    } else if (name === 'is_mythical' && checked) {
        setForm(prev => ({ ...prev, is_legendary: false, is_mythical: true }))
    } else {
        setForm(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
        }))
    }
    }

    function handleSubmit(e: React.FormEvent) {
    e.preventDefault()

    const url    = isEdit ? `http://localhost:3000/api/pokemons/${id}` : 'http://localhost:3000/api/pokemons'
    const method = isEdit ? 'PUT' : 'POST'

    fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
    })
        .then(() => navigate('/'))
        .catch(err => console.error(err))
    }

    return (
    <div className="formContainer">
        <h2>{isEdit ? 'Edit Pokémon' : 'New Pokémon'}</h2>

        <form onSubmit={handleSubmit}>
        <div className="formGrid">
            <label>Dex Number  <input name="national_dex_number" value={form.national_dex_number} onChange={handleChange} type="number" required /></label>
            <label>Name        <input name="name"       value={form.name}       onChange={handleChange} required /></label>
            <label>Ability     <input name="ability"    value={form.ability}    onChange={handleChange} /></label>
            <label>Generation  <input name="generation" value={form.generation} onChange={handleChange} type="number" /></label>
            <label>HP          <input name="hp"         value={form.hp}         onChange={handleChange} type="number" required /></label>
            <label>Attack      <input name="attack"     value={form.attack}     onChange={handleChange} type="number" required /></label>
            <label>Defense     <input name="defense"    value={form.defense}    onChange={handleChange} type="number" required /></label>
            <label>Sp. Attack  <input name="sp_attack"  value={form.sp_attack}  onChange={handleChange} type="number" required /></label>
            <label>Sp. Defense <input name="sp_defense" value={form.sp_defense} onChange={handleChange} type="number" required /></label>
            <label>Speed       <input name="speed"      value={form.speed}      onChange={handleChange} type="number" required /></label>
            <label>Height (m)  <input name="height_m"   value={form.height_m}   onChange={handleChange} type="number" step="0.1" /></label>
            <label>Weight (kg) <input name="weight_kg"  value={form.weight_kg}  onChange={handleChange} type="number" step="0.1" /></label>
            <label>Happiness   <input name="base_happiness" value={form.base_happiness} onChange={handleChange} type="number" /></label>
            <label>Capture Rate <input name="capture_rate"  value={form.capture_rate}  onChange={handleChange} type="number" /></label>
        </div>

        <label className="fullWidth">
            Description
            <textarea name="description" value={form.description} onChange={handleChange} rows={3} />
        </label>

        <div className="checkboxRow">
            <label>
                <input
                name="is_legendary"
                type="checkbox"
                checked={!!form.is_legendary}
                onChange={handleChange}
                /> ⭐ Legendary
            </label>
            <label>
                <input
                name="is_mythical"
                type="checkbox"
                checked={!!form.is_mythical}
                onChange={handleChange}
                /> ✨ Mythical
            </label>
        </div>

        <div className="formButtons">
            <button type="button" className="btnCancel" onClick={() => navigate('/')}>Cancel</button>
            <button type="submit" className="btnSubmit">{isEdit ? 'Update' : 'Create'}</button>
        </div>
        </form>
    </div>
    )
}

export default PokemonForm