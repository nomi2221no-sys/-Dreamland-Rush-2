import { CONFIG } from './config.js';

import { SFX } from './audio.js';

import { Player } from './player.js';

import { Enemy } from './enemy.js';


export class Game {

  constructor(canvas, ui) {

    this.canvas = canvas;

    this.ctx = canvas.getContext('2d');

    this.ui = ui;

    this.player = new Player();

    this.keys = {};

    this.bullets = [];

    this.enemies = [];

    this.score = 0;

    this.level = 1;

    this.lives = CONFIG.INITIAL_LIVES;

    this.spawnTimer = 0;

    this.running = false;

  }


  start() {

    this.player.reset();

    this.bullets = [];

    this.enemies = [];

    this.score = 0;

    this.level = 1;

    this.lives = CONFIG.INITIAL_LIVES;

    this.spawnTimer = 0;

    this.running = true;

    this.updateHUD();

    this.ui.overlay.classList.add('hidden');

    requestAnimationFrame(() => this.loop());

  }


  fire() {

    if (!this.running || this.player.cooldown > 0) return;

    this.bullets.push({

      x: this.player.x + this.player.width / 2 - 4,

      y: this.player.y,

      w: 8,

      h: 16

    });

    this.player.cooldown = 14;

    SFX.shoot();

  }


  update() {

    this.player.update(this.keys);

    if (this.keys['Space']) this.fire();


    this.bullets = this.bullets.filter(b => {

      b.y -= CONFIG.BULLET_SPEED;

      return b.y + b.h > 0;

    });


    this.spawnTimer++;

    const spawnInterval = Math.max(22, 65 - this.level * 5);

    if (this.spawnTimer >= spawnInterval) {

      this.enemies.push(new Enemy(this.level));

      this.spawnTimer = 0;

    }


    for (let i = this.enemies.length - 1; i >= 0; i--) {

      const e = this.enemies[i];

      e.update();


      // Bullet colliding with enemy

      let hit = false;

      for (let j = this.bullets.length - 1; j >= 0; j--) {

        const b = this.bullets[j];

        if (b.x < e.x + e.size && b.x + b.w > e.x && b.y < e.y + e.size && b.y + b.h > e.y) {

          this.bullets.splice(j, 1);

          this.enemies.splice(i, 1);

          this.score += 10;

          SFX.hit();

          const newLevel = Math.floor(this.score / CONFIG.LEVEL_UP_SCORE) + 1;

          if (newLevel > this.level) {

            this.level = newLevel;

            SFX.levelUp();

          }

          this.updateHUD();

          hit = true;

          break;

        }

      }

      if (hit) continue;


      // Enemy reaching the bottom or colliding with player

      const hitPlayer =

        this.player.x < e.x + e.size &&

        this.player.x + this.player.width > e.x &&

        this.player.y < e.y + e.size &&

        this.player.y + this.player.height > e.y;


      if (hitPlayer || e.y > CONFIG.CANVAS_HEIGHT) {

        this.enemies.splice(i, 1);

        this.lives--;

        SFX.damage();

        this.updateHUD();

        if (this.lives <= 0) {

          this.gameOver();

          return;

        }

      }

    }

  }


  draw() {

    this.ctx.clearRect(0, 0, CONFIG.CANVAS_WIDTH, CONFIG.CANVAS_HEIGHT);

    this.player.draw(this.ctx);


    this.ctx.fillStyle = '#3fb950';

    this.bullets.forEach(b => this.ctx.fillRect(b.x, b.y, b.w, b.h));


    this.enemies.forEach(e => e.draw(this.ctx));

  }


  updateHUD() {

    this.ui.score.textContent = this.score;

    this.ui.level.textContent = this.level;

    this.ui.lives.textContent = this.lives;

  }


  gameOver() {

    this.running = false;

    this.ui.title.textContent = 'Game Over!';

    this.ui.subtitle.textContent = 'Your Score: ' + this.score + ' | Level: ' + this.level;

    this.ui.startBtn.textContent = 'Play Again';

    this.ui.overlay.classList.remove('hidden');

  }


  loop() {

    if (!this.running) return;

    this.update();

    this.draw();

    requestAnimationFrame(() => this.loop());

  }

}

h) js/main.js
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
