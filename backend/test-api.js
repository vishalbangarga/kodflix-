import axios from 'axios';
import fs from 'fs';

const TASTEDIVE_URL = 'https://tastedive.com/api/similar';
const API_KEY = '1069504-vishal-C28B9EB5';

try {
    console.log("Fetching...");
    const response = await axios.get(TASTEDIVE_URL, {
        params: {
            q: 'avengers, inception, interstellar',
            type: 'movies',
            info: 1,
            k: API_KEY
        }
    });
    fs.writeFileSync('tastedive-test.log', JSON.stringify(response.data, null, 2));
    console.log("Success!");
} catch (error) {
    console.error("Failed.");
    fs.writeFileSync('tastedive-test.log', 'Error: ' + error.message + '\n' + (error.response ? JSON.stringify(error.response.data) : ''));
}
