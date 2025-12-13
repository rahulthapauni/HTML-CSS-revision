const generateBtn = document.getElementById("generate-btn");
const paletteContainer = document.querySelector(".palette-container");

//load palette data stored in localStorege
window.addEventListener("DOMContentLoaded", loadFullPalette);

//save palette data into localstoreage whenever user close tab, reload page, naviages away or open a new url
window.addEventListener("beforeunload", saveFullPalette);
generateBtn.addEventListener("click", generatePalette);
paletteContainer.addEventListener("click", copyCode);

function generatePalette() {
  const colors = [];

  for (let i = 0; i < 5; i++) {
    colors.push(generateRandomColor());
  }

  updatePaletteDisplay(colors);
}

//professional
function generateRandomColor() {
  return `#${Math.floor(Math.random() * 0xffffff)
    .toString(16)
    .padStart(6, "0")}`;
}

function updatePaletteDisplay(colors) {
  const colorBoxes = document.querySelectorAll(".color-box");
  colorBoxes.forEach((box, index) => {
    //skip locked boxes
    if (box.dataset.locked === "true") return;
    const color = colors[index];
    const colorDiv = box.querySelector(".color");
    const hexValue = box.querySelector(".hex-value");

    colorDiv.style.backgroundColor = color;
    hexValue.textContent = color;
  });
}
/* ------------------------ more color generating function ----------------------- */
// slower due to loop runs 6 times
function generateRandomColor2() {
  const letters = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
    //   give value from 0 to 15 floor keep it till 15
  }

  return color;
}

// generatePallete();
// faster cleaner harder for beginner to understand
function generateRandomColor1() {
  return (
    "#" +
    Math.floor(Math.random() * 16777215)
      .toString(16)
      .padStart(6, "0")
      .toUpperCase()
  );
}

/* ------------------------------ lock / unlock ----------------------------- */

document.querySelectorAll(".lock-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const card = btn.closest(".color-box");
    const isLocked = card.dataset.locked === "true";

    //toggle lock state
    card.dataset.locked = !isLocked;

    //update icon
    if (isLocked) {
      btn.classList.remove("fa-lock");
      btn.classList.add("fa-lock-open");
    } else {
      btn.classList.remove("fa-lock-open");
      btn.classList.add("fa-lock");
    }
  });
});

/* --------------------------- copy functionality --------------------------- */
function copyCode(event) {
  //code will be clicked when we copy icon or the color box it self
  if (event.target.classList.contains("copy-btn")) {
    //user click the copy btn
    //span contains hexvalue
    //copy button
    //so if click on the copy btn go the previous sibling i.e. span tag
    // const hexValue = event.target.previousElementSibling.textContent;

    //catch second previous sibling
    // const hexValue = event.target.previousElementSibling.previousElementSibling.textContent;

    //catch first child from parent
    /*
      parent div color-info
        1.child hex span
        2. lock i
        3. copybtn
         */

    const hexValue = event.target.parentElement.children[0].textContent;
    //add to clipboard
    //TODO: understand event
    navigator.clipboard
      .writeText(hexValue)
      .then(() => showCopySucess(event.target))
      .catch((err) => console.log(err));
    console.log("Click copybtn " + hexValue);
  } else if (event.target.classList.contains("color")) {
    //user click the colorbox
    //go to next sibling and there choose hex-value element
    const hexValue = event.target.nextElementSibling.querySelector(".hex-value").textContent;
    navigator.clipboard
      .writeText(hexValue)
      .then(() => showCopySucess(event.target.nextElementSibling.querySelector(".copy-btn")))
      .catch((err) => console.log(err));
    console.log("click colorbox " + hexValue);
  }
}

function showCopySucess(element) {
  //hide copy btn and show checkmark

  element.classList.remove("far", "fa-copy");
  element.classList.add("fas", "fa-check");
  element.style.color = "#48bb78";

  // go back to previous state afer 1.5 s
  setTimeout(() => {
    element.classList.remove("fas", "fa-check");
    element.classList.add("far", "fa-copy");
    element.style.color = "";
  }, 2000);
}

/* --------- save and load data with lock status into local storage --------- */

/* -------------------------------- Save data ------------------------------- */

function saveFullPalette() {
  const data = [];

  //fill data
  //go thru each colorbox push color: hexvalue, locked: box.dataset.locked
  //save to localStorage

  document.querySelectorAll(".color-box").forEach((box) => {
    data.push({
      color: box.querySelector(".hex-value").textContent,
      locked: box.dataset.locked,
    });
  });
  localStorage.setItem("palette", JSON.stringify(data));
}

function loadFullPalette() {
  const data = JSON.parse(localStorage.getItem("palette"));

  if (!data) return;

  //render color
  document.querySelectorAll(".color-box").forEach((box, index) => {
    const entry = data[index];

    box.querySelector(".color").style.backgroundColor = entry.color;
    box.querySelector(".hex-value").textContent = entry.color;
    box.dataset.locked = entry.locked;

    //update lockicon
    const btn = box.querySelector(".lock-btn");
    if (entry.locked === "true") {
      btn.classList.replace("fa-lock-open", "fa-lock");
    } else {
      btn.classList.replace("fa-lock", "fa-lock-open");
    }
  });
}
