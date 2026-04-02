const express = require('express');
const router = express.Router();

const {
  getPokemons,
  getPokemonById,
  createPokemon,
  updatePokemon,
  deletePokemon,
} = require('../Controllers/pokedex.js');

router.get('/',       getPokemons);
router.get('/:id',    getPokemonById);
router.post('/',      createPokemon);
router.put('/:id',    updatePokemon);
router.delete('/:id', deletePokemon);

module.exports = router;