const toggle = document.getElementById("menu-toggle");
const menu = document.getElementById("navbar-menu");

toggle.onclick = () => {
    menu.classList.toggle("active");
};