 const pokemonNameEl = document.getElementById('pokemon-name');
const pokemonIdEl = document.getElementById('pokemon-id');
const pokemonTypesEl = document.getElementById('pokemon-types');
const pokemonImageEl = document.getElementById('pokemon-image');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

let currentPokemonId = 1; // Empezamos por Bulbasaur

function fetchPokemon(id) {
  return fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
    .then(response => {
      if (!response.ok) throw new Error('Pokémon no encontrado');
      return response.json();
    });
}

function renderPokemon(data) {
  pokemonNameEl.textContent = data.name;
  pokemonIdEl.textContent = data.id;
  pokemonTypesEl.textContent = data.types.map(t => t.type.name).join(', ');
  pokemonImageEl.src = data.sprites.front_default || '';
  pokemonImageEl.alt = data.name;
}

function loadPokemon(id) {
  fetchPokemon(id)
    .then(data => {
      currentPokemonId = data.id;
      renderPokemon(data);
    })
    .catch(err => {
      alert(err.message);
    });
}

prevBtn.addEventListener('click', () => {
  if (currentPokemonId > 1) {
    loadPokemon(currentPokemonId - 1);
  }
});

nextBtn.addEventListener('click', () => {
  loadPokemon(currentPokemonId + 1);
});

// Cargar el primer Pokémon al inicio
loadPokemon(currentPokemonId);
