const circle1 = document.getElementById("SpinningCircle1");
let rotation1 = 0;
function animate1() {
  rotation1 += 0.38;
  circle1.style.transform = `translate(-50%, -50%) rotate(${rotation1}deg)`;
  requestAnimationFrame(animate1);
}
animate1();

const circle2 = document.getElementById("MiddleGlare1");
let rotation2 = 0;
function animate2() {
  rotation2 -= 0.45;
  circle2.style.transform = `translate(-50%, -50%) rotate(${rotation2}deg)`;
  requestAnimationFrame(animate2);
}
animate2();

const circle3 = document.getElementById("MiddleGlare2");
let rotation3 = 0;
function animate3() {
  rotation3 += 0.35;
  circle3.style.transform = `translate(-50%, -50%) rotate(${rotation3}deg)`;
  requestAnimationFrame(animate3);
}
animate3();

const circle4 = document.getElementById("backgroundflare1");
let rotation4 = 0;
function animate4() {
  rotation4 -= 0.28;
  circle4.style.transform = `translate(-50%, -50%) rotate(${rotation4}deg)`;
  requestAnimationFrame(animate4);
}
animate4();

const circle5 = document.getElementById("backgroundflare2");
let rotation5 = 0;
function animate5() {
  rotation5 -= 0.25;
  circle5.style.transform = `translate(-50%, -50%) rotate(${rotation5}deg)`;
  requestAnimationFrame(animate5);
}
animate5();

const circle6 = document.getElementById("ShockwaveTexture1");
let rotation6 = 0;
function animate6() {
  rotation6 -= 0.33;
  circle6.style.transform = `translate(-50%, -50%) rotate(${rotation6}deg)`;
  requestAnimationFrame(animate6);
}
animate6();

const circle7 = document.getElementById("ShockwaveTexture2");
let rotation7 = 0;
function animate7() {
  rotation7 += 0.4;
  circle7.style.transform = `translate(-50%, -50%) rotate(${rotation7}deg)`;
  requestAnimationFrame(animate7);
}
animate7();

const circle8 = document.getElementById("ShockwaveTexture3");
let rotation8 = 0;
function animate8() {
  rotation8 += 0.3;
  circle8.style.transform = `translate(-50%, -50%) rotate(${rotation8}deg)`;
  requestAnimationFrame(animate8);
}
animate8();

const circle9 = document.getElementById("SpinningCircle2");
let rotation9 = 0;
function animate9() {
  rotation9 -= 0.3;
  circle9.style.transform = `translate(-50%, -50%) rotate(${rotation9}deg)`;
  requestAnimationFrame(animate9);
}
animate9();

const circle10 = document.getElementById("BackgroundTechCircle");
let rotation10 = 0;
function animate10() {
  rotation10 -= 0.06;
  circle10.style.transform = `translate(-50%, -50%) rotate(${rotation10}deg)`;
  requestAnimationFrame(animate10);
}
animate10();

const circle11 = document.getElementById("ShardClockPointerMiddle");
let rotation11 = 0;
function animate11() {
  rotation11 += 0.2;
  circle11.style.transform = `translate(-50%, -50%) rotate(${rotation11}deg)`;
  requestAnimationFrame(animate11);
}
animate11();

const circle12 = document.getElementById("OuterCircleEnergy");
let rotation12 = 0;
function animate12() {
  rotation12 += 0.2;
  circle12.style.transform = `translate(-50%, -50%) rotate(${rotation12}deg)`;
  requestAnimationFrame(animate12);
}
animate12();
