/**
 * This is the default playground.
 * You should see a bunny spinning in the right preview pane.
 * Feel free to use this as a starting point for you own playground!
 */
import './style.css';
import { Application, Container, BitmapText, BitmapFont } from 'pixi.js'

import { Viewport } from "pixi-viewport";

// Create our application instance
(async () => {
  const app = new Application();
  await app.init({
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: 0x2c3e50,
  });

  document.body.appendChild(app.canvas);

  const viewport = new Viewport({
    screenWidth: window.innerWidth,
    screenHeight: window.innerHeight,
    worldWidth: 1000,
    worldHeight: 1000,

    events: app.renderer.events // the interaction module is important for wheel to work properly when renderer.view is placed or scaled
  })


  // activate plugins
  viewport.drag().pinch({
    percent: 2,
  }).wheel().decelerate();


  // add the viewport to the stage
  app.stage.addChild(viewport);
  app.ticker.start();



  const observer = new ResizeObserver(() => {
    app.renderer.resize(window.innerWidth, window.innerHeight)
    viewport.resize(window.innerWidth, window.innerHeight)
  });

  observer.observe(document.body);

  // test
  // Create and add a container to the stage
  const container = new Container();

  viewport.addChild(container);


  
  const random = (min: number, max: number) => {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  };

  const sample = (list: string[]) => {
    return list[Math.floor(Math.random() * list.length)];
  };
  const words = ['Hello', '안녕하세요', 'こんにちは', '你好', 'Olá', 'नमस्ते'];

  const randomColor = () =>
    `#${random(0, 0xffffff).toString(16).padStart(6, '0')}`;

  const getID = () =>
    Math.random().toString(36).substring(2, 15) +
    Math.random().toString(36).substring(2, 15);

  const map = new Map();
  let list = Array.from({ length: 100 }).map(() => {
    return {
      id: getID(),
      text: `${sample(words)}, PIXI.JS`,
      color: randomColor(),
    };
  });

  const render = () => {
    list.forEach((item) => {

      const isRendered = Boolean(map.get(item.id));

      const bitmapText =
        isRendered ? map.get(item.id) :
          new BitmapText({
            text: item.text,
            x: random(1, 800),
            y: random(1, 800),
            style: {
              fill: randomColor(),
              stroke: {
                color: '#FFFFFF',
                width: 1,
              },
            },
          });

      bitmapText.text = item.text;

      bitmapText.style = {
        ...bitmapText.style,
        fill: item.color,
      };

      map.set(item.id, bitmapText);

      if (!isRendered) {
        container.addChild(bitmapText);
      }
    });
  };

  render();


  setInterval(() => {
    list = list.map((item) => {
      return {
        ...item,
        text: `${sample(words)}, PIXI.JS`,
        color: randomColor(),
      };
    });

    render();
  }, 1000);
})();
