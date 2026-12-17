require('dotenv').config();

const express = require('express');
const axios = require('axios');
const app = express();

app.set('view engine', 'pug');
app.set('views', __dirname + '/views');
app.use(express.static(__dirname + '/public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// * Please DO NOT INCLUDE the private app access token in your repo. Don't do this practicum in your normal account.
const PRIVATE_APP_ACCESS = process.env.PRIVATE_APP_ACCESS;;

const CUSTOM_OBJECT_TYPE = process.env.CUSTOM_OBJECT_TYPE;
const PORT = process.env.PORT || 3000;

const PROPERTIES = ['name', 'species', 'watering_days'];

const hubspot = axios.create({
    baseURL: 'https://api.hubapi.com',
    headers: {
        Authorization: `Bearer ${PRIVATE_APP_ACCESS}`,
        'Content-Type': 'application/json'
    }
});

// ROUTE 1: homepage. GET all custom object records and render them in a table.
app.get('/', async (req, res) => {
    const url = `/crm/v3/objects/${CUSTOM_OBJECT_TYPE}`;
    try {
        const resp = await hubspot.get(url, {
            params: { properties: PROPERTIES.join(','), limit: 100, archived: false }
        });
        const records = resp.data.results;
        res.render('homepage', { title: 'Plants | Integrating With HubSpot I Practicum', records });
    } catch (error) {
        console.error(error.response ? error.response.data : error.message);
        res.status(500).render('homepage', {
            title: 'Plants | Integrating With HubSpot I Practicum',
            records: [],
            error: 'Could not load records from HubSpot. Check your access token and custom object type in .env.'
        });
    }
});

// ROUTE 2: render the HTML form for creating a new custom object record.
app.get('/update-cobj', (req, res) => {
    res.render('updates', { title: 'Update Custom Object Form | Integrating With HubSpot I Practicum' });
});

// ROUTE 3: POST the form data to HubSpot to create a new record, then redirect home.
app.post('/update-cobj', async (req, res) => {
    const newRecord = {
        properties: {
            name: req.body.name,
            species: req.body.species,
            watering_days: req.body.watering_days
        }
    };
    const url = `/crm/v3/objects/${CUSTOM_OBJECT_TYPE}`;
    try {
        await hubspot.post(url, newRecord);
        res.redirect('/');
    } catch (error) {
        console.error(error.response ? error.response.data : error.message);
        res.status(500).render('updates', {
            title: 'Update Custom Object Form | Integrating With HubSpot I Practicum',
            error: 'Could not create the record in HubSpot. See the terminal for details.',
            values: req.body
        });
    }
});


// * Localhost
app.listen(3000, () => console.log('Listening on http://localhost:3000'));