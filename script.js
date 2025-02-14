const $ = document;
let inputRangeBrightness = $.getElementById("inputRangeBrightness");
let container = $.querySelector(".container");

inputRangeBrightness.addEventListener("input", (e) => {
  container.style.filter = `brightness(${e.target.value}%)`;
  //   $.body.style.background = `rgba(0,0,0,${e.target.value}%)`;
});
