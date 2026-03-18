const fs = require('fs');
const path = require('path');
const dataPath = path.join(__dirname, 'data', 'data.json');
const data = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));

async function fetchImage(query) {
    let url = `https://unsplash.com/napi/search/photos?query=${encodeURIComponent(query)}&per_page=1`;
    let res = await fetch(url);
    if (res.ok) {
        let json = await res.json();
        return json.results[0]?.urls?.regular || null;
    }
    return null;
}

const manualQueries = {
    'Cacio e Pepe': 'pasta dish creamy',
    "Rigatoni all'Amatriciana": 'tomato pasta tube',
    'Saltimbocca alla Romana': 'veal chop meal',
    'Bistecca alla Fiorentina': 'medium rare steak'
};

async function fix() {
    for (let c of data) {
        for (let i of c.items) {
            if (manualQueries[i.name]) {
                const url = await fetchImage(manualQueries[i.name]);
                if (url) {
                    i.image = url;
                    console.log('Fixed', i.name);
                }
            }
        }
    }
    fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
    console.log('Done fixing');
}
fix().catch(console.error);
