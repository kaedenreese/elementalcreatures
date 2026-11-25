// Fetch the creatures
import { KaedenFetcher } from "./KaedenFetcher";

const numbers = [
    20,
    55,
    158,
    100,
    71,
    1,
    75,
    43,
    133,
    153,
    134,
    28,
    142,
    169,
    21,
    114,
    11,
    66,
    160,
    69,
    127,
    91,
    123,
    126,
    88,
    147,
    50,
    105,
    13,
    112,
    82,
    40,
    78,
    48,
    12,
    59,
    14,
    145,
    174,
    45,
    29,
    154,
    39,
    172,
    167,
    54,
    94,
    63,
    51,
    47,
    122,
    109,
    80,
    7,
    15,
    137,
    171,
    165,
    25,
    150,
    116,
    124,
    62,
    168,
    17,
    164,
    95,
    140,
    64,
    27,
    125,
    102,
    93,
    151,
    115,
    119,
    96,
    128,
    41,
    177,
    136,
    32,
    36,
    139,
    118,
    85,
    33,
    73,
    3,
    42,
    98,
    84,
    35,
    24,
    18,
    8,
    53,
    31,
    132,
    107,
    108,
    129,
    58,
    103,
    113,
    10,
    159,
    46,
    89,
    56,
    26,
    4,
    44,
    111,
    79,
    60,
    152,
    141,
    135,
    76,
    99,
    37,
    77,
    68,
    156,
    67,
    173,
    72,
    131,
    120,
    143,
    57,
    23,
    61,
    74,
    92,
    163,
    170,
    87,
    52,
    149,
    6,
    106,
    19,
    130,
    70,
    97,
    161,
    155,
    38,
    157,
    30,
    176,
    16,
    34,
    138,
    49,
    101,
    110,
    178,
    86,
    2,
    104,
    81,
    179,
    121,
    175,
    146,
    162,
    83,
    166,
    180,
    9,
    144,
    22,
    5,
    65,
    148,
    117,
    90
];

const Compendium = [];
const data = {
    card_number: '000',
    guessed_card_number: '000',
    guesses: 0,
    hints: 1
}

const elementKey = [
    'fire',
    'air',
    'rock',
    'water',
    'electric',
    'dark',
    'spirit',
    'omniment',
    'nature',
    'ice'
];

window.addEventListener('load', async () => {
    const search_area = document.getElementById('search');
    const information = await KaedenFetcher('/api/cards');
    const guess_button = document.getElementById('guess');

    Compendium.push(...information[1].cards);

    search_area.disabled = false;
    guess_button.disabled = false;
    search_area.placeholder = 'Your guess...';

    // Get our random card of the day
    let raw_card_number = getDailyValue('2026-11-25', numbers);
    if(raw_card_number < 100) raw_card_number = '0' + raw_card_number;
    if(raw_card_number < 10) raw_card_number = '00' + raw_card_number;

    data.card_number = raw_card_number;

    // Get card hints
    const correct_card = Compendium.find((card) => card.number == data.card_number);
    if(correct_card == undefined) {
        document.getElementById('search_area').innerText = 'Something went wrong...';
    }

    const hint_one = document.getElementById('hint_one');
    const hint_two = document.getElementById('hint_two');
    const hint_three = document.getElementById('hint_three');
    const hint_four = document.getElementById('hint_four');
    hint_one.innerText = `Creature is Level ${correct_card.level}`;
    hint_one.style.display = 'block';
    hint_one.style.backgroundColor = 'rgb(51, 51, 51)';
    hint_two.style.display = 'block';

    hint_two.addEventListener('click', (e) => {
        e.preventDefault();

        // Reveal Hint 3 possibility
        data.hints++;
        hint_two.innerText = `Creature is Power ${correct_card.power}`;
        hint_two.style.backgroundColor = 'rgb(51, 51, 51)';
        hint_three.style.display = 'block';
    });

    hint_three.addEventListener('click', (e) => {
        e.preventDefault();

        // Reveal Hint 4 possibility
        data.hints++;
        hint_three.innerText = `Creature is Species ${correct_card.species_name}`;
        hint_three.style.backgroundColor = 'rgb(51, 51, 51)';
        hint_four.style.display = 'block';
    });

    hint_four.addEventListener('click', (e) => {
        e.preventDefault();
        data.hints++;

        hint_four.innerHTML = '';
        const elementList = document.createElement('div');
        // Reveal Hint 3 possibility
        correct_card.elements.forEach((element) => {
            const index = element.id - 1;
            //if(index == 7) return;
            //console.log(index);
            const imgWrapper = document.createElement('span');
            imgWrapper.classList.add('element-wrapper');
            const img = document.createElement('img');
            img.src = '/images/elements/element_' + elementKey[index] + '.webp';
            img.style.width = '35px';
            img.style.height = 'auto';

            imgWrapper.appendChild(img);

            elementList.appendChild(imgWrapper);
        });
        hint_four.appendChild(elementList);
        hint_four.style.backgroundColor = 'rgb(51, 51, 51)';
    });

    search_area.addEventListener('input', (e) => {
        e.preventDefault();

        // Do a search
        const results = document.getElementById('results');
        results.style.display = 'none';
        if(e.target.value == '') return;
        results.innerText = 'Keep typing...';
        results.style.display = 'block';
        if(e.target.value.length < 2) return;
        const query = e.target.value.toLowerCase();
        const possible_cards = Compendium.filter((card) => card.name.toLowerCase().indexOf(query) > -1);
        results.innerHTML ='';

        possible_cards.forEach((card) => { 
            const wrapper = document.createElement('div');
            wrapper.innerText = card.name;
            wrapper.classList.add('result-item');
            wrapper.addEventListener('click', (e) => {
                e.preventDefault();

                search_area.value = card.name;
                data.guessed_card_number = card.number;
                results.innerHTML ='';
                results.style.display = 'none';
            });
            results.appendChild(wrapper);
        });
    });

    guess_button.addEventListener('click', (e) => {
        e.preventDefault();

        // Check for typed responses
        const guess_value = document.getElementById('search').value.toLowerCase();
        let guessed_card = null;
        Compendium.forEach((card) => {
            const cardName = card.name.toLowerCase();
            if(cardName == guess_value) {
                guessed_card = card.number;
            }
        });

        if(guessed_card != null) data.guessed_card_number = guessed_card;

        // Is this the right guess?
        if(data.card_number == data.guessed_card_number) {
            doWinner();
            return;
         }

        doLoser();
    });
});

function doWinner() {
    document.querySelector('.card').src = `/images/cards/sets/2/fullsize/${data.card_number}.webp`;

    const search_area = document.getElementById('search_area');
    data.guesses++;
    const guess_singular_plural = (data.guesses == 1) ? 'guess' : 'guesses';
    const hints_singular_plural = (data.hints == 1) ? 'hint' : 'hints';
    search_area.innerHTML = `<p>That was correct! It only took you ${data.guesses} ${guess_singular_plural} and ${data.hints} ${hints_singular_plural}. Come back tomorrow for another card.</p>`;
    search_area.style.textAlign = 'center';
}

function doLoser() {
    data.guesses++;

    shakeElement(document.getElementById('card'));

    document.getElementById('guesses_tally').innerText = `Guesses: ${data.guesses}`;

    if(data.guesses > 5) {
        const search_area = document.getElementById('search_area');
        search_area.innerHTML = '<p>Sorry! You ran out of guesses! Try again tomorrow!</p>';
        search_area.style.textAlign = 'center';
    }
}

function shakeElement(element) {
    element.animate([
        { transform: 'translateX(0px)' },
        { transform: 'translateX(-8px)' },
        { transform: 'translateX(8px)' },
        { transform: 'translateX(-8px)' },
        { transform: 'translateX(8px)' },
        { transform: 'translateX(0px)' }
    ], {
        duration: 250,
        iterations: 1,
        easing: 'linear'
    });
}

function getDailyValue(startDate, values) {
    if (!values || values.length === 0) {
        return null;
    }

    const start = new Date(startDate);
    const now = new Date();

    // Normalize both dates to midnight
    start.setHours(0, 0, 0, 0);
    now.setHours(0, 0, 0, 0);

    // Calculate the number of full days elapsed
    const millisecondsPerDay = 24 * 60 * 60 * 1000;
    const daysPassed = Math.floor((now - start) / millisecondsPerDay);

    // Return null if the starting date hasn't arrived
    if (daysPassed < 0) {
        return null;
    }

    // Cycle through the array values
    const index = daysPassed % values.length;

    return values[index];
}