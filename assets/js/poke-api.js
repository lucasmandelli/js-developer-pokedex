const pokeApi = {}

function convertPokeApiToPokemon (pokemonDetail) {
    const pokemon = new Pokemon()

    pokemon.name = pokemonDetail.name
    pokemon.number = pokemonDetail.id

    const types = pokemonDetail.types.map(typeSlot => typeSlot.type.name)
    const [type] = types

    pokemon.type = type
    pokemon.types = types

    pokemon.image = pokemonDetail.sprites.other['official-artwork'].front_default

    return pokemon
}

pokeApi.getPokemonDetail = (pokemon) => {
    return fetch(pokemon.url)
        .then(response => response.json())
        .then(convertPokeApiToPokemon)
}
    
pokeApi.getPokemons = (offset = 0, limit = 5) =>  {
    const url = `https://pokeapi.co/api/v2/pokemon?offset=${offset}&limit=${limit}`

    return fetch(url)
        .then(response => response.json())
        .then(jsonBody => jsonBody.results) // esse segundo then é a resposta do primeiro then
        .then(pokemons => pokemons.map(pokeApi.getPokemonDetail))
        .then(detailRequests => Promise.all(detailRequests))
        .then(pokemonsDetails => pokemonsDetails)
        .catch(error => { console.error('Erro:', error) })
}