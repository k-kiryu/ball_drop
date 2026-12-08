const { Engine, Render, Runner, Bodies, Composite, Events } = Matter;

const engine = Engine.create();
const render = Render.create({
    element: document.querySelector('#stage'),
    engine: engine,
    options: {
        width: 600,
        height: 600,
        wireframes: false,
        background: '#18243a'
    }
});

const wall = (x, y, w, h) => Bodies.rectangle(x, y, w, h, {
    isStatic: true,
    render: { fillStyle: '#7185a7' }
});

Composite.add(engine.world, [
    wall(5, 300, 10, 600),
    wall(595, 300, 10, 600),
    wall(300, 590, 600, 20)
]);

for (let row = 0; row < 6; row++) {
    for (let col = 0; col < 15; col++) {
        const x = 25 + col * 36 + (row % 2) * 15;
        const y = 120 + row * 60;
        const pin = Bodies.circle(x, y, 6, {
            isStatic: true,
            render: { fillStyle: '#fff' }
        });
        Composite.add(engine.world, pin);
    }
}

let ball = null;
const drop = document.querySelector('#drop');
const position = document.querySelector('#position');
const message = document.querySelector('#message');
const coord = document.querySelector('#coord');

drop.addEventListener('click', () => {
    if (ball) return;
    const x = Number(position.value);
    ball = Bodies.circle(x, 35, 10, {
        restitution: 0.65,
        friction: 0.02,
        render: { fillStyle: '#ffd166' }
    });
    Composite.add(engine.world, ball);
    drop.disabled = true;
    message.textContent = '落下中…';
});

Events.on(engine, 'afterUpdate', () => {
    if (!ball) {
        coord.textContent = '座標: -';
        return;
    }

    // 小数点以下を丸めて見やすく表示
    const bx = Math.round(ball.position.x);
    const by = Math.round(ball.position.y);
    coord.textContent = `座標: (x: ${bx}, y: ${by})`;

    if (ball.position.y < 550) return;
    Composite.remove(engine.world, ball);
    ball = null;
    drop.disabled = false;
    message.textContent = '到着！ 次のボールを落とそう。';
});

document.querySelector('#reset').addEventListener('click', () => {
    if (ball) Composite.remove(engine.world, ball);
    ball = null;
    drop.disabled = false;
    message.textContent = '';
    coord.textContent = '座標: -';
});

Render.run(render);
Runner.run(Runner.create(), engine);