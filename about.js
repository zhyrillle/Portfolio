//changes the colors & icons if dark mode
const darkModeToggle = document.getElementById("darkModeToggle");
const darkModeIcon = darkModeToggle.querySelector("img");

darkModeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        darkModeIcon.src = "sun.png"; 

    } else {
        darkModeIcon.src = "moon.png";
    }
});

document.addEventListener("DOMContentLoaded", function () {
    const video = document.querySelector(".video-container video");
    video.playbackRate = 1.5; //changes the speed of the bg video header
});

//to refer the pinpoint of the button
document.querySelectorAll(".ye, .yes").forEach(button => {
    button.addEventListener("click", function() {
        const target = document.querySelector(".rectangle");
        const offset = 90; 
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset;
        window.scrollTo({
            top: targetPosition - offset, behavior: "smooth"
        });
    });
});
//changes the text when hovered
document.querySelectorAll('.infos').forEach(button => {
    let hoverText = ""; 

    if (button.textContent.includes("Female")) hoverText = "★ Gender Reveal";
    else if (button.textContent.includes("ISTJ")) hoverText = "★ MBTI";
    else if (button.textContent.includes("December 20")) hoverText = "★ Born Day";
    else if (button.textContent.includes("Sagittarius")) hoverText = "★ Astrology Sign";
    else if (button.textContent.includes("Dark Feminine")) hoverText = "★ Archetype";
    else if (button.textContent.includes("cats and dogs")) hoverText = "★ fur parent";
    else if (button.textContent.includes("Versatile")) hoverText = "★ yuhhz";
    else if (button.textContent.includes("micro bangs")) hoverText = "★ scissors mi bestie";
    else if (button.textContent.includes("one style")) hoverText = "★ an adventurer";
    else if (button.textContent.includes("Star Gurly")) hoverText = "★ Please I'm a";

    let originalText = button.textContent;

    let maxLength = Math.max(originalText.length, hoverText.length);
    button.style.width = `${maxLength * 15}px`; 

    button.textContent = hoverText; 

    button.addEventListener("mouseenter", function() {
        this.textContent = originalText;
    });

    button.addEventListener("mouseleave", function() {
        this.textContent = hoverText;
    });
});

//transitions the img card
document.addEventListener("scroll", function () { 
    const images = document.querySelectorAll(".polaroid");
    const triggerPoint = window.innerHeight * 0.4;
    const scrollY = window.scrollY; 

    images.forEach((img, index) => {
        const rect = img.getBoundingClientRect();
        
        if (rect.top < triggerPoint) {
            //estimates the distance when it's spread out
            const spreadDistance = (index - (images.length / 2)) * 250 - 5;
            img.style.transform = `translateX(${spreadDistance}px) translateY(270px) rotate(${(index % 2 === 0 ? 1 : -1) * 2}deg)`;
            img.style.opacity = "1";
        } else {            
            //estimates the distance when it's stacked
            const stackSpacing = index * 50;
            const rotation = (index % 2 === 0 ? 2 : -2);
            img.style.transform = `translateX(${50 + stackSpacing}px) rotate(${rotation}deg)`;
            img.style.opacity = "1.0";;
        }
    });
});



