const pokemonId = urlParams.get('id')
const pokemonData = pokeApi.getPokemonDetail(pokemonId).then(loadPokemonData)

const tabs = document.getElementsByClassName('tab')

for (let i = 0; i < tabs.length; i++) {
    tabs[i].addEventListener('click', changeTab)
}
function changeTab (tab) {
    let id = tab.target.id.replace('tab-', '')

    for (let i = 0; i < tabs.length; i++) {
        tabs[i].classList.remove('active')
        document.getElementById(tabs[i].id.replace('tab-', '')).classList.add('hidden')
    }

    tab.target.classList.add('active')
    document.getElementById(id).classList.remove('hidden')
}

function loadPokemonData(pokemon) {
    const header = document.getElementById('pokemon-header')
    header.classList.add(pokemon.type)
    
    addImage(pokemon)
    
    addDetails(pokemon)
    
    const stats = document.getElementById('stats')
    addAbout(stats, pokemon)

    addStats(stats, pokemon)
}

function addImage (pokemon) {
    const imgContainer = document.getElementById('pokemon-img')
    const img = imgContainer.getElementsByTagName('img')[0]
    img.src = pokemon.image
    img.alt = pokemon.name
}

function addDetails (pokemon) {
    const detail = document.getElementById('detail')   
    detail.querySelector('.name').innerHTML = pokemon.name
    detail.querySelector('.number').innerHTML = '#' + pokemon.number

    const types = detail.querySelector('.types')

    pokemon.types.map(type => types.innerHTML += `<span class="${type}">${type}</span>`)
}

function addAbout (stats, pokemon) {
    const about = stats.querySelector('#about')

    about.innerHTML += `
        <li>
            <span class="muted">Height</span>
            <span>${pokemon.height}</span>
        </li>
    `
    
    about.innerHTML += `
        <li>
            <span class="muted">Weight</span>
            <span>${pokemon.weight}</span>
        </li>
    `
    
    about.innerHTML += `
        <li>
            <span class="muted">Abilities</span>
            <span>${pokemon.abilities.join(', ')}</span>
        </li>
    `    
}

function addStats (stats, pokemon) {
    const baseStats = stats.querySelector('#base-stats')

    pokemon.stats.map(stat => {
        let color = stat.value < 50 ? 'red' : 'green'

        baseStats.innerHTML += `
            <li class="stat-row">
                <span class="muted">${stat.name}</span>
                <span>${stat.value}</span>
                <div class="stat-bar">
                    <div class="stat-fill stat-fill--${color}" style="width: ${stat.value}%;"></div>
                </div>
            </li>
        `
    })
}