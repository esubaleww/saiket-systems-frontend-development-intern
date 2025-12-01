const subscribeForm = document.getElementById("subscribe-form");
const emailInput = document.getElementById("subscribe-email");

subscribeForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = emailInput.value.trim();
  if (email) {
    alert(`Thank you for subscribing with ${email}!`);
    emailInput.value = "";
  } else {
    alert("Please enter your email.");
  }
});

const links = document.querySelectorAll("nav a");
links.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute("href"));
    target.scrollIntoView({ behavior: "smooth" });
  });
});
const faders = document.querySelectorAll(".fade-up");

const appearOnScroll = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      } else {
        entry.target.classList.remove("active");
      }
    });
  },
  { threshold: 0.2 }
);

faders.forEach((fader) => appearOnScroll.observe(fader));
