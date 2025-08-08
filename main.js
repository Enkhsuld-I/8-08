let body = document.querySelector("body");
let red = document.querySelector(".red");
let blue = document.querySelector(".blue");

blue.style.width = "50%";
red.style.width = "50%";

body.appendChild(red);
body.appendChild(blue);

document.addEventListener("keydown", onKey);
function onKey(a) {
  if (a.key === "a") {
    red.style.width = parseInt(red.style.width) + 10 + "%";
    console.log(red);
    blue.style.width = parseInt(blue.style.width) - 10 + "%";
  }
  console.log(a);
}
document.addEventListener("keydown", onkey);
function onkey(l) {
  if (l.key === "l") {
    red.style.width = parseInt(red.style.width) - 10 + "%";
    console.log(red);
    blue.style.width = parseInt(blue.style.width) + 10 + "%";
  }
}
