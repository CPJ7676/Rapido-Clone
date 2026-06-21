const express = require('express');
const cors = require('cors');
const path = require('path');
const parser = require('body-parser');
const cookieParser = require('cookie-parser');
const dotenv = require('dotenv');
dotenv.config();
const app = express();
const userModel = require('./models/user');
const captainModel = require('./models/captain');
const userRoutes = require('./routes/userRoutes');
const captainRoutes = require('./routes/captainRoutes');
const rideRoutes = require('./routes/rideRoutes');
const mapRoutes = require('./routes/map.Routes');
const connectToDb = require('./config/dbconnect');
const http = require('http');
const { initSocket } = require('./socket');

app.use(cors());
app.use(express.json());
app.use(parser.urlencoded({ extended: true }));
app.use(cookieParser());


connectToDb();
app.get('/', (req, res) => {
    res.send('Welcome to Rapido API');
});
app.use('/users', userRoutes);
app.use('/captains', captainRoutes);
app.use('/rides', rideRoutes);
app.use('/maps', mapRoutes);

const PORT = process.env.PORT || 5000;
const server = http.createServer(app);
initSocket(server);
server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

module.exports = app;
