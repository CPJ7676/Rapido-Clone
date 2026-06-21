const http = require('http');
const app = require('./index');
const { initSocket } = require('./socket');

const PORT = process.env.PORT || 5000;
const server = http.createServer(app);

initSocket(server);

server.listen(PORT, () => {
	console.log(`Server listening on ${PORT}`);
});


