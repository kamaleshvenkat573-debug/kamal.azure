// Mobile Navigation Toggle
const navToggle = document.createElement("button");
navToggle.innerHTML = "☰";
navToggle.className = "menu-toggle";

const nav = document.querySelector("nav");
document.querySelector(".topbar").prepend(navToggle);

navToggle.addEventListener("click", () => {
    nav.classList.toggle("show");
});

// Read More Button
const readBtn = document.querySelector(".main-news button");

if (readBtn) {
    readBtn.addEventListener("click", () => {
        window.location.href = "article.html";
    });
}

// Scroll Animation
const cards = document.querySelectorAll(".news, .card");

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
});

cards.forEach(card => observer.observe(card));

// Search Filter
const searchInput = document.querySelector(".search-box input");

searchInput.addEventListener("keyup", () => {

    const value = searchInput.value.toLowerCase();

    document.querySelectorAll(".news").forEach(news => {

        const title = news.querySelector("h3").innerText.toLowerCase();

        if (title.includes(value)) {

            news.style.display = "block";

        } else {

            news.style.display = "none";

        }

    });

});

// Current Date
const today = new Date();

const date = today.toLocaleDateString();

const footer = document.querySelector("footer");

footer.innerHTML += `<br><br>Updated : ${date}`;