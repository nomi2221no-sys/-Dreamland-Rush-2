import { CONFIG } from './config.js';


export class Player {

  constructor() {

    this.width = 44;

    this.height = 44;

    this.reset();

  }


  reset() {

    this.x = CONFIG.CANVAS_WIDTH / 2 - this.width / 2;

    this.y = CONFIG.CANVAS_HEIGHT - 64;

    this.speed = CONFIG.PLAYER_SPEED;

    this.cooldown = 0;

  }


  update(keys) {

    if ((keys['ArrowLeft'] || keys['KeyA'] || keys['TouchLeft']) && this.x > 0) {

      this.x -= this.speed;

    }

    if ((keys['ArrowRight'] || keys['KeyD'] || keys['TouchRight']) && this.x < CONFIG.CANVAS_WIDTH - this.width) {

      this.x += this.speed;

    }

    if (this.cooldown > 0) this.cooldown--;

  }


  draw(ctx) {

    ctx.fillStyle = '#58a6ff';

    ctx.beginPath();

    ctx.moveTo(this.x + this.width / 2, this.y);

    ctx.lineTo(this.x, this.y + this.height);

    ctx.lineTo(this.x + this.width, this.y + this.height);

    ctx.closePath();

    ctx.fill();

  }

}
