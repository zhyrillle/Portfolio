//changes the colors & icons if dark mode
const darkModeToggle = document.getElementById("darkModeToggle");
const darkModeIcon = darkModeToggle.querySelector("img");
const spiderImg = document.querySelector(".spider");

darkModeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        darkModeIcon.src = "sun.png";
        spiderImg.src = "spider.png";
    } else {
        darkModeIcon.src = "moon.png";
        spiderImg.src = "spider.png"; 
    }

//animates the spider in up and down loop
    let position = -100;
    let direction = 1;

    function animateSpider() {
        position += direction;
        spiderImg.style.transform = `translateY(${position}px)`;
    
        if (position >= 100 || position <= -100) {
            direction *= -1;
        }
    
        requestAnimationFrame(animateSpider);
    }

    animateSpider();
});










