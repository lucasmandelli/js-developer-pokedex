const pokeApi = {}

function convertPokeApiToPokemon (pokemonDetail) {
    const pokemon = new Pokemon()

    pokemon.name = pokemonDetail.name
    pokemon.id = pokemonDetail.id
    pokemon.number = ('' + pokemonDetail.id).padStart(3, "0")

    pokemon.height = pokemonDetail.height
    pokemon.weight = pokemonDetail.weight

    const types = pokemonDetail.types.map(typeSlot => typeSlot.type.name)
    const [type] = types

    pokemon.type = type
    pokemon.types = types

    pokemon.abilities = pokemonDetail.abilities.map(item => item.ability.name)
    pokemon.stats = pokemonDetail.stats.map(convertPokemonStats)

    pokemon.image = pokemonDetail.sprites.other['official-artwork'].front_default

    return pokemon
}

function convertPokemonStats(stat) {
    const model = new Stat()
    model.name = stat.stat.name
    model.value = stat.base_stat

    return model
}

pokeApi.getPokemonDetail = (pokemon) => {
    const url = typeof pokemon === 'object'
        ? pokemon.url
        : `https://pokeapi.co/api/v2/pokemon/${pokemon}/`

    return fetch(url)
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