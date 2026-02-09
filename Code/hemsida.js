const img = document.getElementById("rotatingImage");
let angle = 0;

function rotate() {
  angle += 0.8;
  img.style.transform = `rotate(${angle}deg)`;
  requestAnimationFrame(rotate);
}

rotate();

const img2 = document.getElementById("rotatingImage2");
let angle2 = 0;

function rotate2() {
  angle2 += -0.8;
  img2.style.transform = `rotate(${angle2}deg)`;
  requestAnimationFrame(rotate2);
}

rotate2();
