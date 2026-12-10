//const colors = ["#D2D5DD","#498C8A"]
  
const button = document.querySelector("#mode");
const page = document.querySelector("body");

function darkMode() {
  page.classList.toggle("darkmode")
}

 button.addEventListener("click", darkMode)

