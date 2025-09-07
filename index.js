function getRandomHexColor() {
  // Generate a random number between 0 and 16777215 (decimal of FFFFFF)
  let randomNum = Math.floor(Math.random() * 16777215);

  // Convert number to hex and pad with leading zeros if needed
  let hexColor = "#" + randomNum.toString(16).padStart(6, "0");

  return hexColor;
}

function randomShape() {
  const shapes = [
    { name: "square", style: { clipPath: "none", borderRadius: "0" } },
    { name: "circle", style: { clipPath: "none", borderRadius: "50%" } },
    {
      name: "oval",
      style: {
        clipPath: "none",
        borderRadius: "50%",
        width: "85px",
        height: "30px",
      },
    },
    {
      name: "diamond",
      style: { clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)" },
    },
    {
      name: "triangle",
      style: { clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)" },
    },
    {
      name: "pentagon",
      style: {
        clipPath: "polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)",
      },
    },
    {
      name: "hexagon",
      style: {
        clipPath:
          "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)",
      },
    },
    {
      name: "heptagon",
      style: {
        clipPath:
          "polygon(50% 0%, 90% 20%, 100% 60%, 75% 100%, 25% 100%, 0% 60%, 10% 20%)",
      },
    },
    {
      name: "octagon",
      style: {
        clipPath:
          "polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)",
      },
    },
    {
      name: "star",
      style: {
        clipPath:
          "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)",
      },
    },
  ];
  let lastIndex = -1; // to avoid repeats

  let shapeDiv = document.querySelector(".shape");
  // pick random index, ensuring it's not the same as last one
  let randomIndex;
  do {
    randomIndex = Math.floor(Math.random() * shapes.length);
  } while (randomIndex === lastIndex);

  const shape = shapes[randomIndex];
  lastIndex = randomIndex;

  // reset width/height each time
  shapeDiv.style.width = "85px";
  shapeDiv.style.height = "85px";
  shapeDiv.style.borderRadius = "0";
  shapeDiv.style.clipPath = "none";

  // apply new styles
  for (let prop in shape.style) {
    shapeDiv.style[prop] = shape.style[prop];
  }

  return shape.name;
}

let colorBtn = document.querySelector(".colorBtn");
let shapeBtn = document.querySelector(".shapeBtn");

colorBtn.addEventListener("click", () => {
  let colorHeading = document.querySelector(".colorHeading");
  let circle = document.querySelector(".circle");

  let hexColor = getRandomHexColor();

  circle.style.backgroundColor = hexColor;
  colorHeading.innerHTML = hexColor;
});

shapeBtn.addEventListener("click", () => {
  randomShape();
  let shapesHeading = document.querySelector(".shapesHeading");
  shapesHeading.innerHTML = randomShape();
});
