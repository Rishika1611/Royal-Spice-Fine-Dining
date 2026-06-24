window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {
        loader.style.opacity = "0";

        setTimeout(() => {
            loader.style.display = "none";
        }, 500);

    }, 1500);

});

// ==========================
// MOBILE MENU
// ==========================

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if(menuToggle){

    menuToggle.addEventListener("click", () => {

        navLinks.classList.toggle("active");

    });

}

// ==========================
// CUSTOM CURSOR
// ==========================

const cursor = document.querySelector(".cursor");

document.addEventListener("mousemove", (e) => {

    if(cursor){

        cursor.style.left = e.clientX + "px";
        cursor.style.top = e.clientY + "px";

    }

});

document.querySelectorAll("a, button").forEach(item => {

    item.addEventListener("mouseenter", () => {

        cursor.style.transform =
        "translate(-50%, -50%) scale(1.8)";

    });

    item.addEventListener("mouseleave", () => {

        cursor.style.transform =
        "translate(-50%, -50%) scale(1)";

    });

});

// ==========================
// COUNTER ANIMATION
// ==========================

const counters = document.querySelectorAll(".counter");

const startCounters = () => {

    counters.forEach(counter => {

        const target =
        +counter.getAttribute("data-target");

        const increment = target / 150;

        const updateCounter = () => {

            const current =
            +counter.innerText;

            if(current < target){

                counter.innerText =
                Math.ceil(current + increment);

                setTimeout(updateCounter, 15);

            }else{

                if(target === 49){

                    counter.innerText = "4.9";

                }else{

                    counter.innerText =
                    target.toLocaleString();

                }

            }

        };

        updateCounter();

    });

};

// ==========================
// INTERSECTION OBSERVER
// ==========================

let statsStarted = false;

const statsSection =
document.querySelector(".stats");

const observer = new IntersectionObserver(

(entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting &&
           !statsStarted){

            startCounters();
            statsStarted = true;

        }

    });

},
{
    threshold:0.4
}

);

if(statsSection){
    observer.observe(statsSection);
}

// ==========================
// REVEAL ANIMATION
// ==========================

const revealElements = document.querySelectorAll(
".about, .realm-card, .chef, .gallery img, .testimonial-card, .stat-card"
);

revealElements.forEach(el => {
    el.classList.add("reveal");
});

const revealOnScroll = () => {

    revealElements.forEach(el => {

        const top =
        el.getBoundingClientRect().top;

        const windowHeight =
        window.innerHeight;

        if(top < windowHeight - 100){

            el.classList.add("active");

        }

    });

};

window.addEventListener(
"scroll",
revealOnScroll
);

revealOnScroll();

// ==========================
// FLOATING PARTICLES
// ==========================

const particleContainer =
document.getElementById(
"particles-container"
);

function createParticle(){

    if(!particleContainer) return;

    const particle =
    document.createElement("span");

    particle.classList.add("particle");

    const size =
    Math.random() * 8 + 2;

    particle.style.width =
    `${size}px`;

    particle.style.height =
    `${size}px`;

    particle.style.left =
    `${Math.random() * 100}%`;

    particle.style.animationDuration =
    `${Math.random() * 10 + 8}s`;

    particle.style.opacity =
    Math.random();

    particleContainer.appendChild(
    particle
    );

    setTimeout(() => {

        particle.remove();

    }, 18000);

}

setInterval(createParticle, 400);

// ==========================
// NAVBAR BACKGROUND ON SCROLL
// ==========================

window.addEventListener("scroll", () => {

    const navbar =
    document.querySelector(".navbar");

    if(window.scrollY > 100){

        navbar.style.background =
        "rgba(10,10,10,0.95)";

    }else{

        navbar.style.background =
        "rgba(255,255,255,0.08)";

    }

});

// ==========================
// SMOOTH SCROLL
// ==========================

document.querySelectorAll(
'a[href^="#"]'
).forEach(anchor => {

    anchor.addEventListener(
    "click",
    function(e){

        e.preventDefault();

        const target =
        document.querySelector(
        this.getAttribute("href")
        );

        if(target){

            target.scrollIntoView({
                behavior:"smooth"
            });

        }

    });

});

// ==========================
// EASTER EGG
// ==========================

let clickCount = 0;

const logo =
document.querySelector(".logo");

if(logo){

    logo.addEventListener(
    "click",
    () => {

        clickCount++;

        if(clickCount === 5){

            alert(
            "👑 Welcome to the King's Secret Vault!"
            );

            clickCount = 0;

        }

    });

}

const realmCards =
document.querySelectorAll(".realm-card");

const modal =
document.getElementById("menuModal");

const modalTitle =
document.getElementById("modalTitle");

const modalDishes =
document.getElementById("modalDishes");

const closeModal =
document.querySelector(".close-modal");

const menuData = {

    fire: {
        title: "🔥 Realm Of Fire",
        dishes: [
            ["Dragon Spice Lamb","₹1299"],
            ["Inferno Chicken","₹999"],
            ["Royal Tandoori Feast","₹1499"]
        ]
    },

    ocean: {
        title: "🌊 Realm Of Ocean",
        dishes: [
            ["Grilled Salmon","₹1599"],
            ["Butter Garlic Prawns","₹1399"],
            ["Ocean King's Platter","₹1999"]
        ]
    },

    earth: {
        title: "🌿 Realm Of Earth",
        dishes: [
            ["Maharaja Paneer","₹899"],
            ["Garden Risotto","₹999"],
            ["Truffle Mushroom Delight","₹1199"]
        ]
    },

    sky: {
        title: "☁️ Realm Of Sky",
        dishes: [
            ["Chef's Signature Steak","₹1999"],
            ["Golden Duck Breast","₹1799"],
            ["Royal Tasting Menu","₹2999"]
        ]
    }

};

realmCards.forEach(card => {

    card.addEventListener("click", () => {

        const realm =
        card.dataset.realm;

        const data =
        menuData[realm];

        modalTitle.textContent =
        data.title;

        modalDishes.innerHTML = "";

        data.dishes.forEach(dish => {

            modalDishes.innerHTML += `
            <div class="dish-item">
                <span class="dish-name">${dish[0]}</span>
                <span class="dish-price">${dish[1]}</span>
            </div>
            `;

        });

        modal.classList.add("active");

    });

});

closeModal.addEventListener(
"click",
() => {

    modal.classList.remove("active");

});

window.addEventListener(
"click",
(e) => {

    if(e.target === modal){

        modal.classList.remove("active");

    }

});