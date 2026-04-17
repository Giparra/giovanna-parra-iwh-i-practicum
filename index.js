require('dotenv').config();
const express = require('express');
const axios = require('axios');
const app = express();

app.set('view engine', 'pug');
app.use(express.static(__dirname + '/public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const PRIVATE_APP_ACCESS = process.env.ACCESS_TOKEN;

const OBJECT_TYPE = '2-60966751';

app.get('/', async (req, res) => {
    const desfilesUrl = `https://api.hubapi.com/crm/v3/objects/${OBJECT_TYPE}?properties=nome_do_enredo,ano_do_desfile,coloca__o`;
    const headers = {
        Authorization: `Bearer ${PRIVATE_APP_ACCESS}`,
        'Content-Type': 'application/json'
    };
    try {
        const resp = await axios.get(desfilesUrl, { headers });
        const data = resp.data.results;
        res.render('homepage', { title: 'Desfiles da Mangueira | Integrating With HubSpot I Practicum', data });
    } catch (error) {
        console.error(error);
    }
});

app.get('/update-cobj', (req, res) => {
    res.render('updates', { title: 'Update Custom Object Form | Integrating With HubSpot I Practicum' });
});

app.post('/update-cobj', async (req, res) => {
    const newDesfile = {
        properties: {
            nome_do_enredo: req.body.name,
            ano_do_desfile: Number(req.body.ano),
            coloca__o: Number(req.body.colocacao)
        }
    };

    const desfilesUrl = `https://api.hubapi.com/crm/v3/objects/${OBJECT_TYPE}`;
    const headers = {
        Authorization: `Bearer ${PRIVATE_APP_ACCESS}`,
        'Content-Type': 'application/json'
    };

    try {
        await axios.post(desfilesUrl, newDesfile, { headers });
        res.redirect('/');
    } catch (error) {
        console.error(error);
    }
});

app.listen(3000);