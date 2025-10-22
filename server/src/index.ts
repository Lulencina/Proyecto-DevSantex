import dotenv from 'dotenv';
// Configuración de las variables de ambiente
dotenv.config();

import Server from "./models/server.js";
const server = new Server();