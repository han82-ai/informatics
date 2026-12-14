let t = 0;

function setup() {
  createCanvas(400, 400);
  noStroke();
}

function draw() {
  background(20);

  for (let x = 25; x < width; x += 50) {
    for (let y = 25; y < height; y += 50) {
      let n = noise(x * 0.01, y * 0.01, t);
      let size = n * 60;
      fill(n * 255, 100, 200);
      circle(x, y, size);
    }
  }

  t += 0.01;
}
