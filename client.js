let http = require('http');

let options = {
    hostname: 'localhost',
    port: 8085,
    path: '/data.html'
};

let callback = (res) => {
    let body = '';
    res.on('data', function(chunk) {
        body += chunk;
    });
    res.on('end', function() {
        console.log(body);
    });

};

http.request(options, callback).end();