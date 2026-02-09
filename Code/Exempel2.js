const circle1 = document.getElementById("CircleSpinningBackground");
let rotation1 = 0;
function animate1() {
  rotation1 += 0.38;
  circle1.style.transform = `translate(-50%, -50%) rotate(${rotation1}deg)`;
  requestAnimationFrame(animate1);
}
animate1();

const circle2 = document.getElementById("CircleSpinningBackground2");
let rotation2 = 0;
function animate2() {
  rotation2 -= 0.38;
  circle2.style.transform = `translate(-50%, -50%) rotate(${rotation2}deg)`;
  requestAnimationFrame(animate2);
}
animate2();

const circle3 = document.getElementById("BlurryGlare");
let rotation3 = 0;
function animate3() {
  rotation3 -= 1.5;
  circle3.style.transform = `translate(-50%, -50%) rotate(${rotation3}deg)`;
  requestAnimationFrame(animate3);
}
animate3();
