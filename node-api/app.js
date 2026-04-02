const express = require('express');
const pokedexRoutes = require('./Routes/pokedex.js');
const cors = require('cors');
const app = express();
const port = 3000;

const corsOptions ={
   origin:'*', 
   credentials:true,            //access-control-allow-credentials:true
   optionSuccessStatus:200,
}
app.use(cors(corsOptions))
app.use(express.json());

app.use('/api/pokemons', pokedexRoutes);

app.listen(port, () => {
  console.log(`API is running on http://localhost:${port}/api/pokemons`);
});   