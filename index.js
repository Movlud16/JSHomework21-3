document.addEventListener("DOMContentLoaded", function() {

    const menuBtn = document.querySelector(".desktop5");
    const sidebar = document.querySelector(".firstul");
    const closeBtn = document.querySelector(".close-menu");
    menuBtn.addEventListener("click", () => {
        sidebar.classList.add("active");
    });
    closeBtn.addEventListener("click", () => {
        sidebar.classList.remove("active");
    });
    dropdown.addEventListener("click", function (e) {
        e.preventDefault();
        submenu.classList.toggle("open");
    });
});


    
    



