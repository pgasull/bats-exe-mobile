import Phaser from 'phaser';
import { gameConfig } from './game/config';
import './style.css';

const game = new Phaser.Game(gameConfig);

window.addEventListener('beforeunload', () => {
  game.destroy(true);
});