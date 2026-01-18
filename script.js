"use strict";

const btn = document.getElementById("btn");
const reset = document.getElementById("reset");

btn.addEventListener("click", function () {
  const colors = ["red", "yellow", "blue", "green"];
  const randomColor = Math.floor(Math.random() * colors.length);
  document.body.style.backgroundColor = colors[randomColor];
});

reset.addEventListener("click", function () {
  document.body.style.backgroundColor = "#a4ac7b";
});
