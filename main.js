//toggle active
let toggles = document.querySelectorAll(".toggle");
toggles.forEach((toggle) => { 
    toggle.addEventListener("click", () => {
        toggle.classList.toggle("toggle_isactive");
        let activeFilter = document.querySelector(".filter_btn_active");
        if (activeFilter) {
            filterExtensions(activeFilter.id);
        }
    });
});

//filter button
let filterbtn = document.querySelectorAll(".filter-btn");
filterbtn.forEach(btn => {
    btn.addEventListener("click", () => {
        let filters = document.querySelectorAll(".filter-btn");
        filters.forEach(b => b.classList.remove("filter_btn_active"));
        btn.classList.add("filter_btn_active");
    });
});

//filter
function filterExtensions(type) {
    let items = document.querySelectorAll(".extension");
    items.forEach(item => {
        let toggle = item.querySelector(".toggle");
        let isactive = toggle.classList.contains("toggle_isactive");
        if (type === "all") {
            item.style.display = "";
        }
        else if (type === "active") {
            item.style.display = isactive ? "" : "none";
        }
        else if (type === "inactive") {
            item.style.display = !isactive ? "" : "none";
        }
    });
};

//filters 
document.getElementById("all").onclick = () => filterExtensions("all");
document.getElementById("active").onclick = () => filterExtensions("active");
document.getElementById("inactive").onclick = () => filterExtensions("inactive");

//remove extension
let removes = document.querySelectorAll(".remove");
removes.forEach((el) => {
    el.addEventListener("click", () => {
        el.closest(".extension").remove();
    });
});

//dark mode
let darkToggle = document.querySelector(".icon2");

//when the page reload get the mode
if (localStorage.getItem("darkMode") === "enabled") {
  document.body.classList.add("dark-mode");
  darkToggle.querySelector("img").src = "./assets/images/icon-sun.svg";
} else {
  document.body.classList.remove("dark-mode");
  darkToggle.querySelector("img").src = "./assets/images/icon-moon.svg";
}

// event when click on dark mode
darkToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  let iconImg = darkToggle.querySelector("img");
  if (document.body.classList.contains("dark-mode")) {
    iconImg.src = "./assets/images/icon-sun.svg"; 
    localStorage.setItem("darkMode", "enabled"); 
  } else {
    iconImg.src = "./assets/images/icon-moon.svg"; 
    localStorage.setItem("darkMode", "disabled"); 
  }
});