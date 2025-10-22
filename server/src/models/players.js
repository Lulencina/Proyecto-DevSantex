import { Model, DataTypes } from 'sequelize';
import bd from '../bd/connection.js';
class Player extends Model {
}
Player.init({
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    long_name: DataTypes.STRING,
    player_face_url: DataTypes.STRING,
    player_positions: DataTypes.STRING,
    club_name: DataTypes.STRING,
    age: DataTypes.INTEGER,
    overall: DataTypes.INTEGER,
    potential: DataTypes.INTEGER,
    value_eur: DataTypes.INTEGER,
    pace: DataTypes.INTEGER,
    shooting: DataTypes.INTEGER,
    passing: DataTypes.INTEGER,
    dribbling: DataTypes.INTEGER,
    defending: DataTypes.INTEGER,
    physic: DataTypes.INTEGER,
    player_traits: DataTypes.STRING,
}, {
    sequelize: bd,
    modelName: 'Player',
    tableName: 'players',
    timestamps: false,
});
export default Player;
