import { Model, DataTypes } from 'sequelize';
import bd from '../bd/connection.js';

class Player extends Model {}

Player.init(
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },

    long_name: { type: DataTypes.STRING, allowNull: false },
    player_face_url: { type: DataTypes.STRING, allowNull: true, defaultValue: 'default-player.png' },
    player_positions: { type: DataTypes.STRING, allowNull: false },
    club_name: { type: DataTypes.STRING, allowNull: false, defaultValue: '' },
    age: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
    nationality_name: { type: DataTypes.STRING, allowNull: false, defaultValue: '' },
    fifa_version: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
    fifa_update: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
    overall: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
    potential: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
    value_eur: { type: DataTypes.BIGINT, allowNull: false, defaultValue: 0 },

    pace: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
    shooting: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
    passing: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
    dribbling: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
    defending: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
    physic: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },

    player_traits: { type: DataTypes.STRING, allowNull: false, defaultValue: '' },
  },
  {
    sequelize: bd,
    modelName: 'Player',
    tableName: 'players',
    timestamps: false,
  }
);

export default Player;
