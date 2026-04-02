const { db } = require('../db.js');

// GET ALL
exports.getPokemons = (_, res) => {
  const q = "SELECT * FROM pokemon";

  db.query(q, (err, data) => {
    if (err) return res.status(500).json(err);

    return res.status(200).json(data);
  });
};

// GET BY ID
exports.getPokemonById = (req, res) => {
  const q = "SELECT * FROM pokemon WHERE id = ?";

  db.query(q, [req.params.id], (err, data) => {
    if (err) return res.status(500).json(err);
    if (data.length === 0) return res.status(404).json({ message: "Pokemon não encontrado" });

    return res.status(200).json(data[0]);
  });
};

// CREATE
exports.createPokemon = (req, res) => {
  const q = `
    INSERT INTO pokemon 
      (national_dex_number, name, hp, attack, defense, sp_attack, sp_defense, speed,
       height_m, weight_kg, description, generation, is_legendary, is_mythical,
       base_happiness, capture_rate, ability)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  const values = [
    req.body.national_dex_number,
    req.body.name,
    req.body.hp,
    req.body.attack,
    req.body.defense,
    req.body.sp_attack,
    req.body.sp_defense,
    req.body.speed,
    req.body.height_m,
    req.body.weight_kg,
    req.body.description,
    req.body.generation,
    req.body.is_legendary ?? false,
    req.body.is_mythical ?? false,
    req.body.base_happiness,
    req.body.capture_rate,
    req.body.ability,
  ];

  db.query(q, values, (err, data) => {
    if (err) return res.status(500).json(err);

    return res.status(201).json({ message: "Pokemon criado!", id: data.insertId });
  });
};

// UPDATE
exports.updatePokemon = (req, res) => {
  const q = `
    UPDATE pokemon SET
      national_dex_number = ?,
      name        = ?,
      hp          = ?,
      attack      = ?,
      defense     = ?,
      sp_attack   = ?,
      sp_defense  = ?,
      speed       = ?,
      height_m    = ?,
      weight_kg   = ?,
      description = ?,
      generation  = ?,
      is_legendary    = ?,
      is_mythical     = ?,
      base_happiness  = ?,
      capture_rate    = ?,
      ability         = ?
    WHERE id = ?
  `;

  const values = [
    req.body.national_dex_number,
    req.body.name,
    req.body.hp,
    req.body.attack,
    req.body.defense,
    req.body.sp_attack,
    req.body.sp_defense,
    req.body.speed,
    req.body.height_m,
    req.body.weight_kg,
    req.body.description,
    req.body.generation,
    req.body.is_legendary ?? false,
    req.body.is_mythical ?? false,
    req.body.base_happiness,
    req.body.capture_rate,
    req.body.ability,
    req.params.id,
  ];

  db.query(q, values, (err, data) => {
    if (err) return res.status(500).json(err);
    if (data.affectedRows === 0) return res.status(404).json({ message: "Pokemon não encontrado" });

    return res.status(200).json({ message: "Pokemon atualizado!" });
  });
};

// DELETE
exports.deletePokemon = (req, res) => {
  const q = "DELETE FROM pokemon WHERE id = ?";

  db.query(q, [req.params.id], (err, data) => {
    if (err) return res.status(500).json(err);
    if (data.affectedRows === 0) return res.status(404).json({ message: "Pokemon não encontrado" });

    return res.status(200).json({ message: "Pokemon deletado!" });
  });
};