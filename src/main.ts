import './style.css';
import { Application, Container, Graphics, Text } from 'pixi.js';

const LOGICAL_WIDTH = 1920;
const LOGICAL_HEIGHT = 1080;

const dialogBox = document.getElementById('dialog-box') as HTMLDivElement;

function showDialog(message: string) {
  dialogBox.textContent = message;
  dialogBox.classList.remove('hidden');
}

dialogBox.addEventListener('click', () => {
  dialogBox.classList.add('hidden');
});

async function init() {
  const app = new Application();

  await app.init({
    background: '#1a1a22',
    resizeTo: window,
    antialias: true,
    resolution: Math.min(window.devicePixelRatio || 1, 2), // Max x2 for mobile gpu
    autoDensity: true,
  });

  const container = document.getElementById('game-container')!;
  container.appendChild(app.canvas);

  // Root container w.in 1900x1080
  const world = new Container();
  app.stage.addChild(world);

  // --- Responsive(mode "contain" ou "cover") ---
  function handleResize() {
    const screenW = app.screen.width;
    const screenH = app.screen.height;

    // Math.min = nothing cut (black bands around)
    // Math.max = fills screen (plan safety margins on backgrounds)
    const scale = Math.min(screenW / LOGICAL_WIDTH, screenH / LOGICAL_HEIGHT);

    world.scale.set(scale);
    world.x = (screenW - LOGICAL_WIDTH * scale) / 2;
    world.y = (screenH - LOGICAL_HEIGHT * scale) / 2;
  }

  handleResize();
  window.addEventListener('resize', handleResize);

  // --- Test scene ---
  const roomBg = new Graphics()
    .rect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT)
    .fill('#2b2d42')
    .rect(60, 60, LOGICAL_WIDTH - 120, LOGICAL_HEIGHT - 120) // Safe area
    .stroke({ width: 4, color: 0x8d99ae, alpha: 0.4 });
  world.addChild(roomBg);

  const label = new Text({
    text: 'Scene 1 — Marker at 1920 × 1080',
    style: { fill: '#edf2f4', fontSize: 42 },
  });
  label.position.set(100, 100);
  world.addChild(label);

  // --- Clickable hotspot example ---
  const keyItem = new Graphics()
    .roundRect(0, 0, 180, 100, 12)
    .fill('#e9c46a');
  keyItem.position.set(870, 490);
  keyItem.eventMode = 'static';
  keyItem.cursor = 'pointer';

  const keyLabel = new Text({
    text: 'Brass key',
    style: { fill: '#1a1a22', fontSize: 22, fontWeight: 'bold' },
  });
  keyLabel.position.set(22, 36);
  keyItem.addChild(keyLabel);

  keyItem.on('pointerdown', () => {
    showDialog('You have picked a brass key.');
    keyItem.visible = false; // Simulates fetch
  });

  world.addChild(keyItem);
}

init();