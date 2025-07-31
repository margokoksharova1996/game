class Game {
    constructor(width, height) {
        this.width = width;
        this.height = height;
        // создает экземпляр игрока, который помещается в свойство player
        this.player = new Player(this);
    }

    update() {
        this.player.update();
    }

    draw(context) {
        this.player.draw(context);
    }
}