const http = require('http');

let mood = '';

const server = http.createServer((request,response) => {
    if(request.method === 'GET') {
    response.writeHead(200, {'content-Type' : 'text/plain utf-8'});
    response.end(mood ? `Animo actual: ${mood}` : 'No hay animo establecido');

    } else if(request.method === 'POST') {
        let newMood = '';

        request.on('data', (chunk) => {
            newMood += chunk;
        });

        request.on('end', () => {
            mood = newMood;

            response.writeHead(200, {'Content-Type' : 'text/plain utf-8'});
            response.end('Animo establecido!');
        });

    } else if(request.method === 'PATCH') {
        let updateMood = '';

        request.on('data', (chunk) => {
            updateMood += chunk;
        });

        request.on('end', () => {
            mood = updateMood;

            response.writeHead(200, {'Content-Type' : 'text/plain utf-8'});
            response.end('Animo actualizado!');
        });

    } else if(request.method === 'DELETE') {
        mood = '';
        response.writeHead(200, {'Content-Type' : 'text/plain utf-8'});
        response.end('Animo eliminado!');
    }
});

server.listen(3000, () => {
    console.log('Server en http://localhost:3000');
})