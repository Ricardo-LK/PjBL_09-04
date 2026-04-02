import { BrowserRouter, Routes, Route } from 'react-router-dom'
import DataList from './components/DataList'
import PokemonForm from './components/PokemonForm'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <h1>Ricardo's Pokédex</h1>
      <Routes>
        <Route path="/"        element={<DataList />} />
        <Route path="/new"     element={<PokemonForm />} />
        <Route path="/edit/:id" element={<PokemonForm />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App