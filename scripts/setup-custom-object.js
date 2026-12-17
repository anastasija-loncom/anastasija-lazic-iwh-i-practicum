// Optional helper: creates the "Plants" custom object schema (associated with contacts)
// and adds three sample records. Run once with: npm run setup-object
// Requires PRIVATE_APP_ACCESS in your .env file.
require('dotenv').config();
const axios = require('axios');

const hubspot = axios.create({
    baseURL: 'https://api.hubapi.com',
    headers: {
        Authorization: `Bearer ${process.env.PRIVATE_APP_ACCESS}`,
        'Content-Type': 'application/json'
    }
});

const schema = {
    name: 'plants',
    labels: { singular: 'Plant', plural: 'Plants' },
    primaryDisplayProperty: 'name',
    requiredProperties: ['name'],
    searchableProperties: ['name', 'species'],
    associatedObjects: ['CONTACT'],
    properties: [
        { name: 'name', label: 'Name', type: 'string', fieldType: 'text' },
        { name: 'species', label: 'Species', type: 'string', fieldType: 'text' },
        { name: 'watering_days', label: 'Water every (days)', type: 'number', fieldType: 'number' }
    ]
};

const sampleRecords = [
    { name: 'Fernando', species: 'Boston fern', watering_days: '3' },
    { name: 'Spike', species: 'Aloe vera', watering_days: '14' },
    { name: 'Monty', species: 'Monstera deliciosa', watering_days: '7' }
];

(async () => {
    try {
        const { data } = await hubspot.post('/crm/v3/schemas', schema);
        console.log('Custom object created.');
        console.log('  objectTypeId:', data.objectTypeId);
        console.log('  fullyQualifiedName:', data.fullyQualifiedName);

        for (const properties of sampleRecords) {
            const rec = await hubspot.post(`/crm/v3/objects/${data.objectTypeId}`, { properties });
            console.log(`  Created record ${rec.data.id}: ${properties.name}`);
        }

        console.log(`\nAdd this to your .env file:\nCUSTOM_OBJECT_TYPE=${data.objectTypeId}`);
        console.log(`\nList view link for your README (replace <test-account-id>):`);
        console.log(`https://app.hubspot.com/contacts/<test-account-id>/objects/${data.objectTypeId}/views/all/list`);
    } catch (error) {
        console.error(JSON.stringify(error.response ? error.response.data : error.message, null, 2));
        process.exit(1);
    }
})();
