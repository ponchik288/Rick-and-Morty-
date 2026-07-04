const axios = require("axios");
const { RICK_AND_MORTY_API_URL } = require("../config/env");

function createHttpError(status, message) {
  const error = new Error(message);
  error.status = status;
  return error;
}

function normalizeListQuery(query) {
  const params = {};

  if (query.page) params.page = query.page;
  if (query.name) params.name = query.name;
  if (query.status) params.status = query.status;
  if (query.gender) params.gender = query.gender;

  return params;
}

async function getCharacters(query) {
  try {
    const params = normalizeListQuery(query);

    const response = await axios.get(`${RICK_AND_MORTY_API_URL}/character`, {
      params,
    });

    return response.data;
  } catch (error) {
    if (error.response?.status === 404) {
      return {
        info: {
          count: 0,
          pages: 0,
          next: null,
          prev: null,
        },
        results: [],
      };
    }

    throw createHttpError(502, "Failed to fetch characters from external API");
  }
}

function getEpisodeIdFromUrl(url) {
  return url.split("/").filter(Boolean).pop();
}

async function getEpisodeDetails(episodeUrls) {
  if (!episodeUrls || episodeUrls.length === 0) {
    return [];
  }

  const ids = episodeUrls.map(getEpisodeIdFromUrl).join(",");

  const response = await axios.get(`${RICK_AND_MORTY_API_URL}/episode/${ids}`);
  const episodes = Array.isArray(response.data) ? response.data : [response.data];

  return episodes.map((episode) => ({
    id: episode.id,
    name: episode.name,
    code: episode.episode,
    airDate: episode.air_date,
  }));
}

async function getCharacterById(id) {
  try {
    const response = await axios.get(`${RICK_AND_MORTY_API_URL}/character/${id}`);
    const character = response.data;
    const episodes = await getEpisodeDetails(character.episode);

    return {
      ...character,
      episodes,
    };
  } catch (error) {
    if (error.response?.status === 404) {
      throw createHttpError(404, "Character not found");
    }

    throw createHttpError(502, "Failed to fetch character details from external API");
  }
}

module.exports = {
  getCharacters,
  getCharacterById,
};
