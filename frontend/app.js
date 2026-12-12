
var express = require('express');
var app = express();

app.set('view engine', 'ejs');

const URL = process.env.URL || 'http://localhost:8000/api';

const fetch = (...args) =>
    import('node-fetch').then(({ default: fetch }) => fetch(...args));

app.get('/', function(req, res) {

    fetch(`${URL}/get_data`)
        .then(response => response.json())
        .then(data => {
            res.render('index', { data: data });
        })
        .catch(err => {
            console.error(err);
            res.status(500).send('Error fetching data from API');
        });

}); // Missing closing bracket in your original code

app.listen(3000, function() {
    console.log("Server running on port 3000");
});
