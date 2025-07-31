class Player {
    constructor(game) {
        this,game = game;
        this.width = 120;
        this.height = 190;
        this.x = 20;
        this.y = 100;
        this.speedY = 0;
    }
    // обновление состояния игрока
    update() {
        this.y +=this.speedY;
    }
    // отрисовка игрока на канвасе
    draw(context) {
        context.fillRect(this.x, this.y, this.width, this.height);
    }



}