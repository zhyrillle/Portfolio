//changes the colors & icons if dark mode
const darkModeToggle = document.getElementById("darkModeToggle");
const darkModeIcon = darkModeToggle.querySelector("img");
const crownImg = document.querySelector(".crown");
const fbImg = document.querySelector(".fb");
const igImg = document.querySelector(".ig");
const mailImg = document.querySelector(".mail");

darkModeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        darkModeIcon.src = "sun.png"; 
        crownImg.src = "test3.jpg";
        fbImg.src = "fbw.png";
        igImg.src = "igw.png";
        mailImg.src = "mailw.png";
    } else {
        darkModeIcon.src = "moon.png";
        crownImg.src = "test1.jpg";
        fbImg.src = "fb.png";
        igImg.src = "ig.png";
        mailImg.src = "mail.png";
    }
});
// to ensure that all the input field is filled
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("form");

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const message = document.getElementById("message").value;

        if (name === "" || email === "" || message === "") {
            alert("Please fill in all fields!");
        } else {
            alert("Message Sent Successfully!");
            form.reset();
        }
    }); 
});