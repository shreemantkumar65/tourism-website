// A click scrolls the page, which would immediately hand the indicator back to
// updateNav(). Treat scroll events as click-initiated until they stop arriving.
const NAV_SCROLL_SETTLE_MS = 150;
let clickScrollInProgress = false;
let clickScrollTimer = null;

function markClickScroll() {
    clickScrollInProgress = true;
    if (clickScrollTimer !== null) {
        clearTimeout(clickScrollTimer);
    }
    clickScrollTimer = setTimeout(() => {
        clickScrollInProgress = false;
        clickScrollTimer = null;
    }, NAV_SCROLL_SETTLE_MS);
}

// Nav click indicator. Uses the themed .nav-current class instead of injecting
// hardcoded border colours, so it follows the active theme. Delegated, and no
// longer gated on window.screen.width, so it works at every viewport width —
// the old gate also left removeall() undefined on desktop, which made the hero
// "Learn more" link throw.
function setNavCurrent(target) {
    const link =
        typeof target === "string" ? document.querySelector(target) : target;
    if (!link) {
        return;
    }
    document.querySelectorAll(".cir_border").forEach((el) => {
        el.classList.remove("nav-current");
    });
    // .active (added by updateNav while scrolling) and .nav-current are
    // mutually exclusive, so only one indicator is ever visible.
    document.querySelectorAll(".nav-links li a").forEach((el) => {
        el.classList.remove("active");
    });
    link.classList.add("nav-current");
    markClickScroll();
}

document.addEventListener("click", (event) => {
    const link =
        event.target instanceof Element
            ? event.target.closest(".nav-links a")
            : null;
    if (link) {
        setNavCurrent(link);
    }
});

$("#about").on("mouseover", function () {
    introAboutLogoTransition();
});

// Light/Dark toggle. The mode itself is resolved by the inline bootstrap in
// index.html <head> before first paint; this file only syncs the checkbox with
// the already-set attribute and applies/persists later changes.
const checkbox = document.getElementById("checkbox");

function introAboutLogoTransition() {
    $("#about-quad").css("top", "70%");
    $("#about-quad").css("opacity", "1");
}

if (checkbox) {
    checkbox.checked = document.documentElement.dataset.theme === "light";

    checkbox.addEventListener("change", () => {
        const theme = checkbox.checked ? "light" : "dark";
        document.documentElement.dataset.theme = theme;
        try {
            localStorage.setItem("tourism_website_theme", theme);
        } catch (e) {
            // Storage is unavailable (e.g. Safari private mode); the mode still
            // applies for this page view.
        }
    });
}

// scroll button

let mybutton = document.getElementById("upbtn");

window.onscroll = function () {
    scrollFunction();
};

function scrollFunction() {
    if (
        document.body.scrollTop > 20 ||
        document.documentElement.scrollTop > 20
    ) {
        mybutton.style.display = "block";
    } else {
        mybutton.style.display = "none";
    }
}
function topFunction() {
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
}

// Update Navbar While Scrolling
function updateNav() {
    const navCurrent = document.querySelector(".nav-current");
    if (navCurrent) {
        if (clickScrollInProgress) {
            // Still the scroll the click started: keep .nav-current as the only
            // indicator and leave .active alone.
            markClickScroll();
            return;
        }
        // The user scrolled without clicking, so the click indicator is stale.
        navCurrent.classList.remove("nav-current");
    }

    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-links li a");

    sections.forEach((section, index) => {
        const rect = section.getBoundingClientRect();

        if (window.screen.width <= 425) {
            if (rect.top <= 1300) {
                navLinks.forEach((navLink) => {
                    navLink.classList.remove("active");
                });
                navLinks[index].classList.add("active");
            }
        } else if (425 <= window.screen.width <= 768) {
            if (rect.top <= 1250) {
                navLinks.forEach((navLink) => {
                    navLink.classList.remove("active");
                });
                navLinks[index].classList.add("active");
            }
        } else {
            if (rect.top <= 1000) {
                navLinks.forEach((navLink) => {
                    navLink.classList.remove("active");
                });
                navLinks[index].classList.add("active");
            }
        }
    });
}

window.addEventListener("scroll", updateNav);
