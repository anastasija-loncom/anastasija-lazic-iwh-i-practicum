# Integrating With HubSpot I: Foundations Practicum

This repository is for the Integrating With HubSpot I: Foundations course. It is a Node.js app (Express, Axios, Pug) that reads and creates records of a **Plants** custom object through the HubSpot CRM API.

## Custom object list view

Link to the custom object list view in my test account:

https://app.hubspot.com/contacts/150006478/objects/2-258465329/views/all/list

## Custom object: Plants

| Property | Internal name | Type |
|---|---|---|
| Name | `name` | string (text) |
| Species | `species` | string (text) |
| Water every (days) | `watering_days` | number |

The object is associated with Contacts.

## Routes

- `GET /` gets all Plants records and shows them in a table.
- `GET /update-cobj` shows a form to create a new Plant.
- `POST /update-cobj` sends the form data to HubSpot to create the record, then redirects to `/`.

## Running Locally
1. 'npm install'
2. 'node index.js'
3. Open http://localhost:3000
