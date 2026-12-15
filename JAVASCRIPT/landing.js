const slides = [
  {
    title: "Complete Auth Flow 1",
    text: "Beautiful dark/light mode with smooth transition, persisted across all pages and session."
  },
  {
    title: "Complete Auth Flow 2",
    text: "Beautiful dark/light mode with smooth transition, persisted across all pages and session."
  },
  {
    title:"Complete Auth Flow 3", 
    text: "Beautiful dark/light mode with smooth transition, persisted across all pages and session."
  }
];

let current = 0;

const title = document.querySelector(".complete h2");
const text = document.querySelector(".complete p");

const prev = document.querySelector(".arrow-left");
const next = document.querySelector(".arrow-right");

const dots = document.querySelectorAll(".dots span");

function showSlide(index) {
    title.textContent = slides[index].title;
    text.textContent = slides[index].text;

    dots.forEach(dot => dot.classList.remove("active"));
    dots[index].classList.add("active");
}

next.addEventListener("click", () => {
    current++;
    if (current >= slides.length) current = 0;
    showSlide(current);
});

prev.addEventListener("click", () => {
    current--;
    if (current < 0) current = slides.length - 1;
    showSlide(current);
});

setInterval(() => {
    current++;
    if (current >= slides.length) current = 0;
    showSlide(current);
}, 3000);

showSlide(current);

const themeLink = document.querySelector("nav ul li:nth-child(3) a");

themeLink.addEventListener("click", function(e) {
    e.preventDefault();
    document.body.classList.toggle("dark");
});

const buttons = document.querySelectorAll("button");

buttons.forEach(btn => {
    btn.addEventListener("click", () => {

        if (btn.textContent.trim() === "Sign Up") {
            window.location.href = "signup.html";
        }

        if (btn.textContent.trim() === "I already have an account") {
            window.location.href = "signup.html";
        }

    });
});
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", function(e) {

        const text = this.textContent.trim();

        if(text==="About"){
            e.preventDefault();
            document.getElementById("centre").scrollIntoView({behavior:"smooth"});
        }

        if(text==="Services"){
            e.preventDefault();
            document.getElementById("include").scrollIntoView({behavior:"smooth"});
        }

    });
});