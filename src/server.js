const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const cookieParser = require("cookie-parser");
const helmet = require('helmet');
const router = require('./Router/router');
require('dotenv').config();
require('./Database/connection')();

const http = require("http");
const { initSocket } = require("./Socket/socket");

const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: [
        "http://localhost:5173",
        "http://175.1.1.177:5173",
        "https://astro-lop.vercel.app"
    ],
     credentials: true
}));
app.use(morgan('dev'));
app.use(
    helmet({
        crossOriginResourcePolicy: { policy: "cross-origin" },
    })
);
app.use('/api', router);
app.use('/src/Uploads', express.static('src/Uploads'));
app.get('/', (req, res) => {
    res.send('Astro Server is running at 5000!');
});

const server = http.createServer(app);
initSocket(server);



const PORT = process.env.PORT
server.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 Server running on port ${PORT}`);
});


