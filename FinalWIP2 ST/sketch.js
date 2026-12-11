let colorList = ['red','green','white'];
let dc;
let x1 = 720;
let y1 = 650;
var game1 = "start";
let hat;
let carrotN;
let coals = [];
let stickR;
let stickL;

function setup() {
  createCanvas(1440, 750);
  if (frameCount % 10 === 0) {
    dc = random(colorList);
  }

  hat = new DraggingObject(287.5, 300);
  carrotN = new DraggingObject(100, 650);
  stickR = new DraggingObject(1200, 500);
  stickL = new DraggingObject(1200, 400);
}

function resetItems() {
  hat.x = 287.5;
  hat.y = 300;
  carrotN.x = 100;
  carrotN.y = 650;
  stickR.x = 1200;
  stickR.y = 500;
  stickL.x = 1200;
  stickL.y = 400;
}

function Playgame() {
  background("lightblue");
  fill("white");
  circle(x1, y1, 300);
  circle(x1, y1 - 190, 250);
  circle(x1, y1 - 345, 200);
  if (frameCount % 10 === 0) {
    dc = random(colorList);
  }
  fill(dc);
  textSize(50);
  text("Build Your Snowman", 200, 100);
  text("Press r to Restart", 1000, 100);
}

function Hat(hx, hy) {
  fill("black");
  rect(hx, hy, 80, 110);
  rect(hx - 37.5, hy + 100, 150, 25);
}

function carrot(cx, cy) {
  fill("orange");
  triangle(cx, cy, cx - 100, cy + 20, cx, cy + 40);
}

function sticks(rx, ry, lx, ly) {
  fill("brown");
  rect(rx, ry, 150, 30);
  rect(rx - 60, ry + 10, 65, 10);
  rect(rx - 30, ry + 27.5, 45, 10);
  rect(rx - 30, ry - 7.5, 45, 10);

  rect(lx, ly, 150, 30);
  rect(lx + 140, ly + 12.5, 65, 10);
  rect(lx + 130, ly + 30, 45, 10);
  rect(lx + 130, ly - 7.5, 45, 10);
}

function keyPressed() {
  print('key', key);
  if (key === 'r' || key === 'R') {
    game1 = "start";
    resetItems();
  } else if (key === 'p' || key === 'P') {
    game1 = "game";
  }
}

function drawStartScreen() {
  background("lightblue");
  textSize(50);
  fill("red");
  text("Build Snowman", 500, 100);
  text("Press p to Start", 500, 500);
}

function draw() {
  if (game1 === "start") {
    drawStartScreen();
  } else if (game1 === "game") {
    Playgame();
    Hat(hat.x, hat.y);
    carrot(carrotN.x, carrotN.y);
    sticks(stickR.x, stickR.y, stickL.x, stickL.y);
  }
}

function mousePressed() {
  carrotN.SDragger();
  hat.SDragger();
  stickR.SDragger();
  stickL.SDragger();

  }

function mouseDragged() {
  hat.Dragger();
  carrotN.Dragger();
  stickR.Dragger();
  stickL.Dragger();
}

function mouseReleased() {
  hat.Dragging = false;
  carrotN.Dragging = false;
  stickR.Dragging = false;
  stickL.Dragging = false;
}

class DraggingObject {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.Dragging = false;
  }

  Dragger() {
    if (this.Dragging) {
      this.x = mouseX;
      this.y = mouseY;
    }
  }

  SDragger() {
    if (dist(mouseX, mouseY, this.x, this.y) < 100) {
      this.Dragging = true;
    }
  }
}
