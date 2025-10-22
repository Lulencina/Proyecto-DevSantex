import { Router } from 'express';
import { createPlayer, deletePlayer, getPlayer, getPlayers, updatePlayer } from '../controllers/players.js';
import validateToken from './validateToken.js';

const router = Router();

router.get('/', getPlayers);
router.get('/:id',validateToken, getPlayer);
router.delete('/:id', deletePlayer);
router.post('/', createPlayer)
router.put('/:id', updatePlayer);

export default router;