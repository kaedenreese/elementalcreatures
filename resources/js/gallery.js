import { KaedenFetcher } from "./KaedenFetcher.js";
import moment from "moment";

const cardEffectObject = {
    'ascend': 'To move a Creature from your Discard to your <b>Sideline</b>. This is not considered "playing" a card.',
    'bounce': 'To return an opponent\'s Creature from play to its owner\'s hand.',
    'descend': 'To move a Creature <b>you control</b> from your <b>Sideline</b> to the Discard.',
    'destroy': 'To remove a Creature from play by placing it in its owner\'s Discard.',
    'disarm': 'To remove a Creature\'s Effect. DISARMED Creatures are treated as if they no longer have an Effect.',
    'evolve': 'To LEVEL UP a Creature into another Creature of the same Species. When a creature EVOLVES, the new Creature enters play with (+1) Power Counters equal to the Power of the returned Creature.',
    'exert': 'To move a Creature <b>you control</b> from your <b>Sideline</b> to your <b>Frontline</b>',
    'intimidate': 'To move an opponent\'s Creature from their <b>Frontline</b> to their <b>Sideline</b>',
    'level up': 'To play a Level 2 or higher Creature to your <b>Frontline</b> by returning a Creature of 1 level lower from your <b>Sideline</b> to your hand. This is not considered WITHDRAWING a Creature.',
    'mutate': 'To LEVEL UP a Creature into a Creature of a different Species.',
    'neutralize': 'To render a Creature unable to contribute towards its owner\'s total Power. NEUTRALIZED Creatures are also DISARMED, cannot have or gain Power Counters, and still REST at the end of the Round.',
    'rest': 'To move a Creature from your <b>Frontline</b> to your <b>Sideline</b>. When a creature RESTS, it is no longer NEUTRALIZED or DISARMED and all (-1) Power Counters are removed.',
    'restore': 'To remove the DISARMED and NEUTRALIZED statuses from a Creature.',
    'retreat': 'To move a Creature <b>you control</b> from your <b>Frontline</b> to your <b>Sideline</b>.',
    'taunt': 'To move an opponent\'s Creature from their <b>Sideline</b> to their <b>Frontline</b>.',
    'teleport': 'To shuffle a Creature into its owner\'s Deck.',
    'venture': 'Look at the specified number of cards from the top of your deck, then put any number on top and the rest on the bottom in any order.',
    'withdraw': 'To return a Creature <b>you control</b> from play to your hand.'
};

window.addEventListener('load', () => {
    App.init();
});

class Gallery {
    CardsBySet;
    Parameters = {
        'set': 2,
        'elements': [],
        'notelements': [],
        'species': [],
        'notspecies': [],
        'query': ''
    };

    elementKey = [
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
    ]

    constructor() {
    }

    async init() {
        // Pull all card info
        const route = '/api/cards';

        let json = await KaedenFetcher(route);
        //console.log(json);

        this.CardsBySet = json;
        this.generateCards();

        const textToggle = document.getElementById('text_only_mode');
        textToggle.addEventListener('input', () => {
            this.generateCards();
        });

        
        const dialog = document.getElementById('card_display');
        const closeButton = document.querySelector('.close-dialog');
        closeButton.addEventListener('click', () => {
            dialog.close();
        });

        const starterSet = document.querySelector('[data-cardset="' + this.Parameters.set + '"]');
        starterSet.classList.remove('option-noselected');
        starterSet.classList.add('option-selected');

        const searchBox = document.getElementById('search');
        searchBox.addEventListener('input', (e) => {
            this.Parameters.query = e.target.value;
            this.generateCards();
        });

        let sets = document.querySelectorAll('[data-cardset]');
        sets.forEach((button) => {
            button.addEventListener("click", (e) => {
                const cardset_id = button.getAttribute('data-cardset');
                sets.forEach((set) => {
                    if(cardset_id != this.Parameters.set) {
                        set.classList.remove('option-selected');
                        set.classList.add('option-noselected');
                    }
                });

                if(cardset_id != this.Parameters.set) {
                    this.Parameters.set = Number(cardset_id);
                    e.target.classList.remove('option-noselected');
                    e.target.classList.add('option-selected');
                }
                if(cardset_id == 1) document.getElementById('card_set_description').innerText = '* Cards with a white border are updated in Alpha Evolved, and the Alpha Evolved text is to be used in all cases';
                else document.getElementById('card_set_description').innerText = '';
                this.generateCards();
            });
        });

        let elements = document.querySelectorAll('[data-element]');
        elements.forEach((button) => {
            button.addEventListener("click", (e) => {
                const element_id = Number(button.getAttribute('data-element'));
                const viewElement = this.Parameters.elements.indexOf(element_id);
                const hideElement = this.Parameters.notelements.indexOf(element_id);

                if(viewElement != -1) {
                    this.Parameters.elements.splice(viewElement, 1);
                    this.Parameters.notelements.push(Number(element_id));
                    e.target.classList.remove('option-selected');
                    e.target.classList.add('option-deselected');
                    this.generateCards();
                    return;
                }

                if(hideElement != -1) {
                    this.Parameters.notelements.splice(hideElement, 1);
                    e.target.classList.remove('option-deselected');
                    e.target.classList.add('option-noselected');
                    this.generateCards();
                    return;
                }

                this.Parameters.elements.push(Number(element_id));
                e.target.classList.remove('option-noselected');
                e.target.classList.add('option-selected');
                this.generateCards();
            });
        });

        

        let species = document.querySelectorAll('[data-species]');
        species.forEach((button) => {
            button.addEventListener("click", (e) => {
                const species_id = Number(button.getAttribute('data-species'));
                const viewElement = this.Parameters.species.indexOf(species_id);
                const hideElement = this.Parameters.notspecies.indexOf(species_id);

                if(viewElement != -1) {
                    this.Parameters.species.splice(viewElement, 1);
                    this.Parameters.notspecies.push(Number(species_id));
                    e.target.classList.remove('option-selected');
                    e.target.classList.add('option-deselected');
                    this.generateCards();
                    return;
                }

                if(hideElement != -1) {
                    this.Parameters.notspecies.splice(hideElement, 1);
                    e.target.classList.remove('option-deselected');
                    e.target.classList.add('option-noselected');
                    this.generateCards();
                    return;
                }

                this.Parameters.species.push(Number(species_id));
                e.target.classList.remove('option-noselected');
                e.target.classList.add('option-selected');
                this.generateCards();
            });
        });
    }

    checkElement(card) {
        let hasElement = false;

        for(let i = 0; i < card.elements.length; i++) {
            if(this.Parameters.elements.length != 0) {
                if(this.Parameters.elements.includes(card.elements[i].id)) {
                    hasElement = true;
                };
            }
            if(this.Parameters.notelements.includes(card.elements[i].id)) return false;
        }

        if(!hasElement && this.Parameters.elements.length != 0) return false;
        return true;
    }

    generateCards() {
        const gallery = document.getElementById('gallery');
        const textToggle = document.getElementById('text_only_mode').checked;

        gallery.innerHTML = '';

        let results = [];
        this.CardsBySet.forEach((set) => {
            // Filter cards not in this set
            if(set.id == this.Parameters.set) {
                const cards = set.cards;

                cards.forEach((card) => {
                    if(!this.checkElement(card)) return;
                    // Process selections
                    if(this.Parameters.notspecies.includes(card.species_id)) return;
                    if(this.Parameters.species.length != 0) {
                        if(!this.Parameters.species.includes(card.species_id)) return;
                    }

                    // Finally, queries
                    if(this.Parameters.query.length > 1) {
                        if(!card.effect.toLowerCase().includes(this.Parameters.query.toLowerCase()) && !card.name.toLowerCase().includes(this.Parameters.query.toLowerCase())) return;
                    }
                    results.push(card);

                    
                });
            }
        });

        if(results.length == 0) document.getElementById('gallery').innerHTML = '<div style="text-align: center;">There are no cards that match your criteria...</div>';
        else {
            if(textToggle){
                gallery.style.display = "unset";
                results.forEach((card) => {
                    const cardWrapper = document.createElement('div');
                    cardWrapper.classList.add('card-wrapper');

                    const cardTitle = document.createElement('div');
                    cardTitle.classList.add('h3-wrapper');
                    const horizontalBar = document.createElement('div');
                    horizontalBar.classList.add('horizontal-bar');
                    const horizontalBar2 = document.createElement('div');
                    horizontalBar2.classList.add('horizontal-bar');
                    const cardName = document.createElement('h3');
                    cardName.innerText = card.name;

                    cardTitle.appendChild(horizontalBar);
                    cardTitle.appendChild(cardName);
                    cardTitle.appendChild(horizontalBar2);

                    const species = document.createElement('div');
                    species.style.textAlign = 'center';
                    species.innerText = card.species_name;
                    species.style.marginBottom = '10px';

                    const elementList = document.createElement('div');
                    elementList.classList.add('flex-center');
                    elementList.style.marginBottom = '10px';

                    const elementNameArray = [];

                    card.elements.forEach((element) => {
                        elementNameArray.push(element.name);
                        const index = element.id - 1;
                        //if(index == 7) return;
                        //console.log(index);
                        const imgWrapper = document.createElement('div');
                        imgWrapper.classList.add('gallery-element-wrapper');
                        const img = document.createElement('img');
                        img.src = '/images/elements/element_' + this.elementKey[index] + '.webp';
                        img.classList.add('img-fit-vertical');
                        //img.alt = this.elementKey[index][0].toUpperCase() + this.elementKey[index].slice(1);

                        imgWrapper.appendChild(img);

                        elementList.appendChild(imgWrapper);
                    });

                    const cardTopRow = document.createElement('div');
                    cardTopRow.classList.add('card-info-wrapper');
                    const cardLevel = document.createElement('div');
                    cardLevel.innerText = 'Level ' + card.level;
                    const cardPower = document.createElement('div');
                    cardPower.innerText = 'Power ' + card.power;
                    const cardNumber = document.createElement('div');
                    cardNumber.innerText = '# ' + card.number;

                    cardTopRow.appendChild(cardLevel);
                    cardTopRow.appendChild(cardPower);
                    cardTopRow.appendChild(cardNumber);

                    const cardEffectType = document.createElement('p');
                    cardEffectType.classList.add('card-effect-type');
                    cardEffectType.innerText = card.effect_type.name + ' Effect';

                    const cardEffect = document.createElement('p');
                    cardEffect.classList.add('card-effect-text');
                    cardEffect.innerText = card.effect;

                    cardWrapper.appendChild(cardTitle);
                    cardWrapper.appendChild(species);
                    cardWrapper.appendChild(elementList);
                    cardWrapper.appendChild(cardEffectType);
                    cardWrapper.appendChild(cardEffect);
                    cardWrapper.appendChild(cardTopRow);

                    const cardInfoWrapper = document.createElement('div');
                    cardInfoWrapper.classList.add('card-notes-wrapper');

                    const notesPadding = document.createElement('div');
                    notesPadding.classList.add('notes-padding');

                    const notesTitle = document.createElement('p');
                    notesTitle.innerText = 'Notes';
                    notesTitle.classList.add('card-effect-type');
                    notesPadding.appendChild(notesTitle);

                    const notesList = document.createElement('ul');
                    notesList.classList.add('ruling-text', 'card-notes');
                    const elementListItem = document.createElement('li');
                    elementListItem.style.marginBottom = '1rem';
                    elementListItem.innerText = 'Elements: ' + elementNameArray.join(', ');
                    notesList.appendChild(elementListItem);

                    const cardText = card.effect.toLowerCase();
                    Object.keys(cardEffectObject).forEach((effect) => {
                        if(cardText.includes(effect)) {
                            const capitalizeFirstLetter = effect.charAt(0).toUpperCase() + effect.slice(1);
                            const effectListItem = document.createElement('li');
                            effectListItem.style.marginBottom = '1rem';
                            effectListItem.innerHTML = `${capitalizeFirstLetter}: ${cardEffectObject[effect]}`;
                            notesList.appendChild(effectListItem);
                        }
                    });

                    notesPadding.appendChild(notesList);
                    cardInfoWrapper.style.marginBottom = '1rem';
                    cardInfoWrapper.appendChild(notesPadding);
                    cardWrapper.appendChild(cardInfoWrapper);

                    if(card.rulings.length != 0) {
                        const notesWrapper = document.createElement('div');
                        notesWrapper.classList.add('card-notes-wrapper');

                        const notesPadding = document.createElement('div');
                        notesPadding.classList.add('notes-padding');

                        const notesTitle = document.createElement('p');
                        notesTitle.innerText = 'Rulings';
                        notesTitle.classList.add('card-effect-type');
                        notesPadding.appendChild(notesTitle);
                        card.rulings.forEach((ruling) => {
                            const rulingDate = document.createElement('p');
                            const date = moment.utc(ruling.updated_at);
                            rulingDate.innerText = date.format('MM/DD/YYYY');

                            const rulingBox = document.createElement('div');
                            rulingBox.classList.add('ruling-text');
                            rulingBox.innerHTML = ruling.text;
                            rulingBox.classList.add('card-notes');

                            notesPadding.appendChild(rulingDate);
                            notesPadding.appendChild(rulingBox);
                        });

                        notesWrapper.appendChild(notesPadding);
                        cardWrapper.appendChild(notesWrapper);
                    }

                    gallery.appendChild(cardWrapper);
                });

                return;
            }

            // Graphical version
            gallery.style.display = "flex";
            gallery.style.flexWrap = "wrap";
            gallery.style.gap = '10px';
            results.forEach((card) => {
                const thumbnailPath = '/images/cards/sets/' + card.card_set_id + '/thumbnails/';
                const cardwrapper = document.createElement('div');
                cardwrapper.classList.add('card-image-wrapper');

                const image = document.createElement('img');
                let imageFileName = card.number + '.webp';
                if(card.number < 10) imageFileName = '00' + card.number + '.webp';
                else if(card.number < 100) imageFileName = '0' + card.number + '.webp';

                image.classList.add('img-fit');
                image.src = thumbnailPath + imageFileName;
                image.alt = card.name;
                image.loading = 'lazy';

                const elementNameArray = [];

                card.elements.forEach((element) => {
                    elementNameArray.push(element.name);
                });

                cardwrapper.appendChild(image);
                cardwrapper.addEventListener('click', () => {
                    const dialog = document.getElementById('card_display');
                    const cardImage = document.getElementById('card_image');
                    const cardRulings = document.getElementById('card_rulings');
                    const fullsizePath = '/images/cards/sets/' + card.card_set_id + '/fullsize/';

                    cardImage.innerHTML = '';
                    const newImage = document.createElement('img');
                    newImage.alt = card.name;
                    newImage.src = fullsizePath + imageFileName;
                    newImage.classList.add('img-fit');

                    cardImage.appendChild(newImage);
                    cardRulings.innerHTML = '';
                    
                    const notesPadding = document.createElement('div');
                    notesPadding.classList.add('notes-padding');

                    const notesTitle = document.createElement('p');
                    notesTitle.innerText = 'Notes';
                    notesTitle.classList.add('card-effect-type');
                    notesPadding.appendChild(notesTitle);

                    const notesList = document.createElement('ul');
                    notesList.classList.add('ruling-text', 'card-notes');
                    const elementListItem = document.createElement('li');
                    elementListItem.style.marginBottom = '1rem';
                    elementListItem.innerText = 'Elements: ' + elementNameArray.join(', ');
                    notesList.appendChild(elementListItem);

                    const cardText = card.effect.toLowerCase();
                    Object.keys(cardEffectObject).forEach((effect) => {
                        if(cardText.includes(effect)) {
                            const capitalizeFirstLetter = effect.charAt(0).toUpperCase() + effect.slice(1);
                            const effectListItem = document.createElement('li');
                            effectListItem.style.marginBottom = '1rem';
                            effectListItem.innerHTML = `${capitalizeFirstLetter}: ${cardEffectObject[effect]}`;
                            notesList.appendChild(effectListItem);
                        }
                    });

                    notesPadding.appendChild(notesList);
                    notesPadding.style.maxWidth = '500px';
                    notesPadding.style.margin = '0 auto';
                    notesPadding.style.marginBottom = '1rem';
                    cardRulings.appendChild(notesPadding);

                    if(card.rulings.length != 0) {
                        const notesWrapper = document.createElement('div');
                        notesWrapper.classList.add('card-notes-wrapper');

                        const notesPadding = document.createElement('div');
                        notesPadding.classList.add('notes-padding');

                        const notesTitle = document.createElement('p');
                        notesTitle.innerText = 'Rulings';
                        notesTitle.classList.add('card-effect-type');
                        notesPadding.appendChild(notesTitle);
                        card.rulings.forEach((ruling) => {
                            const rulingDate = document.createElement('p');
                            const date = moment.utc(ruling.updated_at);
                            rulingDate.innerText = date.format('MM/DD/YYYY');

                            const rulingBox = document.createElement('div');
                            rulingBox.classList.add('ruling-text');
                            rulingBox.innerHTML = ruling.text;
                            rulingBox.classList.add('card-notes');

                            notesPadding.appendChild(rulingDate);
                            notesPadding.appendChild(rulingBox);
                        });

                        notesWrapper.appendChild(notesPadding);
                        cardRulings.appendChild(notesWrapper);
                    }

                    dialog.showModal();
                });

                gallery.appendChild(cardwrapper);
            });
        }
    }
}

const App = new Gallery();