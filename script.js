const cardBox = document.getElementById('cardBox');
const nameInput = document.getElementById('nameInput');
const houseSelect = document.getElementById('houseSelect');

const characters = [
    {
        name: "Hermione Granger",
        actor: "Emma Watson",
        gender: "female",
        house: "Gryffindor",
        wandCore: "dragon heartstring",
        alive: true,
        image: "https://i.pinimg.com/474x/e4/55/24/e45524d1c8d77239f8191e1a42030cc9.jpg"
    },
    {
        name: "Draco Malfoy",
        actor: "Tom Felton",
        gender: "male",
        house: "Slytherin",
        wandCore: "unicorn tail-hair",
        alive: true,
        image: "https://i.pinimg.com/736x/24/9e/c5/249ec5417d483aa7a7fc2372fb0a227d.jpg"
    },
    {
        name: "Harry Potter",
        actor: "Daniel Radcliffe",
        gender: "male",
        house: "Gryffindor",
        wandCore: "phoenix feather",
        alive: true,
        image: "https://avatars.mds.yandex.net/get-kinopoisk-post-img/1374145/13418541db82848210f6b9a8dfc487b1/960"
    },
    {
        name: "Ron Weasley",
        actor: "Rupert Grint",
        gender: "male",
        house: "Gryffindor",
        wandCore: "unicorn tail-hair",
        alive: true,
        image: "https://i.pinimg.com/originals/84/d9/b3/84d9b357cedb46544eb2d02ee70f7936.jpg?nii=t"
    },
    {
        name: "Luna Lovegood",
        actor: "Evanna Lynch",
        gender: "female",
        house: "Ravenclaw",
        wandCore: "dragon heartstring",
        alive: true,
        image: "https://www.syfy.com/sites/syfy/files/2019/04/luna_lovegood.jpg"
    },
    {
        name: "Severus Snape",
        actor: "Alan Rickman",
        gender: "male",
        house: "Slytherin",
        wandCore: "unknown",
        alive: false,
        image: "https://halvamedia.sovcombank.ru/medialibrary/b7Sh3GtAGJt3rIUMWtnL8Y4Z3EJFRil9AQbaPDQq.png"
    }
];

function populateHouseFilter() {
    const houses = [...new Set(characters.map(c => c.house))].sort();
    houses.forEach(house => {
        const option = document.createElement('option');
        option.value = house;
        option.textContent = house;
        houseSelect.appendChild(option);
    });
}

function renderCards(list) {
    cardBox.innerHTML = '';

    if (list.length === 0) {
        cardBox.innerHTML = '<p class="no-results">No characters found matching your criteria.</p>';
        return;
    }

    list.forEach(char => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${char.image}" alt="${char.name}" class="card-image" loading="lazy" 
                 onerror="this.src='https://via.placeholder.com/400x300?text=No+Image'">
            <div class="card-content">
                <h3 class="card-title">${char.name}</h3>
                <p class="card-info"><span>Actor:</span> ${char.actor}</p>
                <p class="card-info"><span>Gender:</span> ${char.gender}</p>
                <p class="card-info"><span>House:</span> ${char.house}</p>
                <p class="card-info"><span>Wand core:</span> ${char.wandCore}</p>
                <p class="card-info"><span>Alive:</span> ${char.alive ? 'yes' : 'no'}</p>
            </div>
        `;
        cardBox.appendChild(card);
    });
}

function filterCharacters() {
    const nameQuery = nameInput.value.toLowerCase().trim();
    const houseQuery = houseSelect.value;

    const filtered = characters.filter(char => {
        const matchesName = char.name.toLowerCase().includes(nameQuery);
        const matchesHouse = !houseQuery || char.house === houseQuery;
        return matchesName && matchesHouse;
    });

    renderCards(filtered);
}


nameInput.addEventListener('input', filterCharacters);
houseSelect.addEventListener('change', filterCharacters);

populateHouseFilter();
renderCards(characters);