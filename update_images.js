const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, 'data', 'data.json');
const data = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));

async function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function fetchImage(query) {
    let url = `https://unsplash.com/napi/search/photos?query=${encodeURIComponent(query)}&per_page=3&orientation=squarish`;
    let res = await fetch(url);
    if (!res.ok) {
        url = `https://unsplash.com/napi/search/photos?query=${encodeURIComponent(query)}&per_page=3`;
        res = await fetch(url);
    }
    
    if (res.ok) {
        const json = await res.json();
        if (json.results && json.results.length > 0) {
            // Unsplash regular urls are ~1080px wide
            return json.results[0].urls.regular;
        }
    }
    return null;
}

// Fallbacks for queries that might be too Italian
const queryMap = {
    "Bruschetta Classica": "Bruschetta appetizer",
    "Carpaccio di Manzo": "Beef carpaccio",
    "Caprese di Bufala": "Caprese salad",
    "Fritto Misto": "Fried calamari seafood",
    "Arancini Siciliani": "Arancini fried rice balls",
    "Cacio e Pepe": "Cacio e pepe pasta",
    "Carbonara Authentica": "Carbonara pasta",
    "Rigatoni all'Amatriciana": "Amatriciana pasta",
    "Lasagna Verde al Forno": "Lasagna slice",
    "Pappardelle al Cinghiale": "Pappardelle meat sauce",
    "Saltimbocca alla Romana": "Veal prosciutto",
    "Ossobuco alla Milanese": "Ossobuco meat",
    "Branzino al Forno": "Roasted sea bass fish",
    "Bistecca alla Fiorentina": "T-bone steak grilled",
    "Pollo alla Cacciatora": "Chicken cacciatora stew",
    "Margherita D.O.P.": "Pizza margherita",
    "Diavola Moderna": "Pepperoni pizza spicy",
    "Quattro Formaggi": "Cheese pizza",
    "Capricciosa": "Pizza capricciosa",
    "Prosciutto e Rucola": "Pizza prosciutto arugula",
    "Tiramisù Classico": "Tiramisu dessert",
    "Panna Cotta al Cioccolato": "Panna cotta dessert",
    "Cannoli Siciliani": "Cannoli dessert",
    "Gelato Artigianale": "Italian Gelato ice cream",
    "Torta della Nonna": "Lemon tart dessert"
};

async function main() {
    for (const cat of data) {
        // Stop fetching heavily for wines and cocktails, just general ones to avoid hitting limits
        for (const item of cat.items) {
            let q = queryMap[item.name] || item.name;
            if (cat.categoryId === 'wines') {
                q = 'wine bottle glass';
            } else if (cat.categoryId === 'cocktails') {
                q = item.name + ' cocktail';
            }
            
            console.log(`Fetching for ${item.name} (query: ${q})...`);
            const url = await fetchImage(q);
            if (url) {
                item.image = url;
            } else {
                console.log(`FAILED for ${item.name}`);
            }
            await delay(500); // polite delay
        }
    }

    fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
    console.log("Done!");
}

main().catch(console.error);
