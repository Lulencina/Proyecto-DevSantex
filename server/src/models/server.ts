import express from 'express';
import type { Application, Request, Response } from 'express';
import routesPlayers from '../routes/players.js';
import bd from '../bd/connection.js';
import cors from 'cors';
import router from '../routes/users.js';
import { User } from './users.js';
import Player from './players.js';

class Server {
  private app: Application;
  private port: string;

  constructor() {
    this.app = express();
    this.port = process.env.PORT || '3001';
    this.middlewares();
    this.routes();
    this.bdConnectAndListen();
  }

  private async bdConnectAndListen() {
    await this.bdConnect();
    this.listen();
  }

  private listen() {
    this.app.listen(this.port, () => {
      console.log(`Aplicación corriendo en el puerto ${this.port}`);
    });
  }

  private routes() {
    this.app.get('/', (req: Request, res: Response) => {
      res.json({ msg: 'API Working' });
    });

    this.app.use('/api/players', routesPlayers);
    this.app.use(router);
  
    this.imageProxyRoute();
    }

  private imageProxyRoute() {
    this.app.get('/api/image-proxy', async (req: Request, res: Response) =>{
      const url = req.query.url as string;
      if(!url) {
        return res.status(400).send('❌ Falta la URL de la imagen');
      }
      try { 
        const response = await fetch(url, {
          headers:{
            'User-Agent':
              'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Safari/537.36',
          },
        });
        if(!response.ok) 
          return res.status(response.status).send('Error al cargar la imagen.');
        
         const arrayBuffer = await response.arrayBuffer();
         const buffer = Buffer.from(arrayBuffer);

         res.setHeader('Content-Type', response.headers.get('content-type') || 'image/png');
         res.send(buffer);
      } catch (error) {
        console.error('❌ Error en el proxy de imagen:', error);
        res.status(500).send('Error al obtener imagen');
      }
    })
  }

  private middlewares() {
    this.app.use(express.json());
    this.app.use(cors());
  }

  private async bdConnect() {
    try {
      console.log('🔍 Conexión DB:', {
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
        user: process.env.DB_USER,
        database: process.env.DB_NAME
      });
      await bd.authenticate();
      console.log('✅ Base de datos conectada correctamente');

      await User.sync({ alter: false });
      console.log('✅ Tabla User sincronizada o ya existe');
      await Player.sync({ alter: false }); 
      console.log('✅ Tabla Player sincronizada o ya existe');
    } catch (error) {
      console.error('❌ Error al conectarse a la base de datos:', error);
      process.exit(1); 
    }
  }
}

export default Server;