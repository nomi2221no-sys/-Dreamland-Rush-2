import { CONFIG } from './config.js';


export class Enemy {

  constructor(level) {

    this.size = 34;

    this.x = Math.random() * (CONFIG.CANVAS_WIDTH - this.size);

    this.y = -this.size;

    this.speed = CONFIG.ENEMY_BASE_SPEED + level * 0.45 + Math.random();

    this.color = level % 2 === 0 ? '#f85149' : '#d29922';

  }


  update() {

    this.y += this.speed;

  }


  draw(ctx) {

    ctx.fillStyle = this.color;

    ctx.fillRect(this.x, this.y, this.size, this.size);

  }

}
