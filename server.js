const express = require('express');
const app = express();


app.get('/', (req, res) => {
    res.send("Welcome to Express");
    
})

app.get('/greetings/:username',(req,res) => {
    const { username } = req.params;
    res.send(`Hello, ${username}!`)
})

app.get('/roll/:num',(req,res) => {
    const param = req.params.num;

    if (isNaN.param) {
        return res.status(400).send("Must be a number!")
    }
    const roll = Math.floor(Math.random() * param)
    res.send(`Hello, ${roll}!`)
})

app.get('/collectibles/:index', (req, res) => {
const index = parseInt(req.params.index);
  const collectibles = [
    { name: 'shiny ball', price: 5.95 },
    { name: 'autographed picture of a dog', price: 10 },
    { name: 'vintage 1970s yogurt SOLD AS-IS', price: 0.99 }
  ];

 if (isNaN(index) || index < 0 || index >= collectibles.length) {
        return res.status(404).send('This item is not yet in stock. Check back soon!');
    }

    const item = collectibles[index]
    res.send(`So, you want the ${item.name}? For ${item.price}, it can be yours`)
})

app.get('/shoes', (req, res) => {


    const shoes = [
      { name: "Birkenstocks", price: 50, type: "sandal" },
      { name: "Air Jordans", price: 500, type: "sneaker" },
      { name: "Air Mahomeses", price: 501, type: "sneaker" },
      { name: "Utility Boots", price: 20, type: "boot" },
      { name: "Velcro Sandals", price: 15, type: "sandal" },
      { name: "Jet Boots", price: 1000, type: "boot" },
      { name: "Fifty-Inch Heels", price: 175, type: "heel" }
  ];

  let filteredShoes = shoes;

    if (req.query['min-price']) {
        const minPrice = parseFloat(req.query['min-price']);
        filteredShoes = filteredShoes.filter(shoes => shoes.price >= minPrice);
    }

    
    if (req.query['max-price']) {
        const minPrice = parseFloat(req.query['max-price']);
        filteredShoes = filteredShoes.filter(shoes => shoes.price <= maxPrice);
    }


    if (req.query.type){
        filteredShoes = filteredShoes.filter(shoes => shoes.type === req.query.type);
    }

    res.send(filteredShoes)
})


app.listen(3000, () => {
    console.log("Listening to post 3000");
    
})