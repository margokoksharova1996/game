const game = new Game(canvas.width, canvas.height);

function animate() {
    ctx.clearRect(0,0, canvas.width, canvas.height);
    game.draw(ctx);
    game.update();
    requestAnimationFrame(animate);
    
}



//обработчик события, который срабатывает после загрузки всех ресурсов (картинок, стилей и т.д.)
window.addEventListener('load', function() {
    const canvas = this.document.getElementById('canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = 1500;
    canvas.height = 500;
})