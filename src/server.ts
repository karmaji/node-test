import app from './app.js';
import http from 'http';
import dotenv from 'dotenv';
dotenv.config();
import {sequelize} from './config/db.js';
import {intitSocket} from './sockets/socket.js'
const PORT = process.env.PORT || 3000;

const server = async()=>{
    await sequelize.authenticate();
    await sequelize.sync({alter:true});
    const httpServer = http.createServer(app);

    httpServer.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
}

server();
