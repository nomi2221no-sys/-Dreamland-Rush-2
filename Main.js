import { Game } from './game.js';


const canvas = document.getElementById('gameCanvas');

const ui = {

  score: document.getElementById('score'),

  level: document.getElementById('level'),

  lives: document.getElementById('lives'),

  overlay: document.getElementById('overlay'),

  title: document.getElementById('overlay-title'),

  subtitle: document.getElementById('overlay-subtitle'),

  startBtn: document.getElementById('start-btn')

};


const game = new Game(canvas, ui);


window.addEventListener('keydown', e => {

  game.keys[e.code] = true;

  if (e.code === 'Space') e.preventDefault();

});

window.addEventListener('keyup', e => { game.keys[e.code] = false; });


ui.startBtn.addEventListener('click', () => game.start());


// Mobile touch controls

const leftBtn = document.getElementById('btn-left');

const rightBtn = document.getElementById('btn-right');

const fireBtn = document.getElementById('btn-fire');


leftBtn.addEventListener('pointerdown', () => game.keys['TouchLeft'] = true);

leftBtn.addEventListener('pointerup', () => game.keys['TouchLeft'] = false);

leftBtn.addEventListener('pointerleave', () => game.keys['TouchLeft'] = false);


rightBtn.addEventListener('pointerdown', () => game.keys['TouchRight'] = true);

rightBtn.addEventListener('pointerup', () => game.keys['TouchRight'] = false);

rightBtn.addEventListener('pointerleave', () => game.keys['TouchRight'] = false);


fireBtn.addEventListener('click', () => game.fire());
