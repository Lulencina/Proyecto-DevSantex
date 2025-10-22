import type { Request, Response } from 'express';
import Player from '../models/players.js';

export const getPlayers = async (req: Request, res: Response) => {
        const listPlayers = await Player.findAll()

    res.json( listPlayers )
}

export const getPlayer = async (req: Request, res: Response) => {
    const { id } = req.params;
    const player = await Player.findByPk(id);
    
    if(player){
        res.json(player)
    } else {
        res.status(404).json({
            msg: `No existe un jugador con el id ${id}`
        })
    }
}   
export const deletePlayer = async (req: Request, res: Response) => {
    const { id } = req.params;
    const player = await Player.findByPk(id);

    if(!player) {
        res.status(404).json({
            msg: `No existe un jugador con el id ${id}`
        })
    } else {
        await player.destroy();
        res.json({
            msg: 'El jugador fue eliminado con éxito!'
        })
    }
}

export const createPlayer = async (req:Request , res: Response) => {
  try {
    console.log('Datos recibidos:', req.body)
    const data = req.body;

    if (!data.value_eur || data.value_eur < 0) data.value_eur = 0;

    const player = await Player.create(req.body);
    res.json(player);
  } catch (error) {
    console.error('Error al crear jugador completo:', error);
    res.status(500).json({ message: 'Error al crear jugador', error });
  }
};

export const updatePlayer = async (req: Request, res: Response) => {
    const { id } = req.params;
    const { body } = req;
    
    try {
        const player = await Player.findByPk(id);
    
    if(player){
        await player.update(body);
        res.json({
            msg: 'El jugador se actualizó correctamente.'
        })
    } else {
        res.status(404).json({
            msg: `No existe un jugador con el id ${id}` 
        })
    }
    } catch (error) {
        console.log(error);
        res.json({
            msg: 'Oops.. Hubo un error, comuníquese con soporte.'
        })
    }
    
}