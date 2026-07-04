const {
  getCharacters,
  getCharacterById,
} = require("../services/rickMorty.service");

async function listCharacters(req, res, next) {
  try {
    const data = await getCharacters(req.query);
    return res.json(data);
  } catch (error) {
    next(error);
  }
}

async function characterDetails(req, res, next) {
  try {
    const { id } = req.params;
    const data = await getCharacterById(id);
    return res.json(data);
  } catch (error) {
    next(error);
  }
}

module.exports = {
  listCharacters,
  characterDetails,
};
