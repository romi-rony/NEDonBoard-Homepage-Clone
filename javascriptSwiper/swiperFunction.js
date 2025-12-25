// Swiper function

const feedbackSwiper = new Swiper(".feedback", {
  slidesPerView: 1,
  loop: true,
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
  navigation: {
    nextEl: ".feedback-next-btn",
    prevEl: ".feedback-prev-btn",
  },
  breakpoints: {
    0: {
      slidesPerView: 1,
      spaceBetween: 20,
    },
    650: {
      slidesPerView: 2,
      spaceBetween: 40,
    },
    950: {
      slidesPerView: 3,
      spaceBetween: 40,
    },
  },
});

// Form validation
const form = document.getElementById("subscribeForm");
const emailInput = document.querySelector("#emailInput");
const emailError = document.querySelector("#emailError");
const btn = form.querySelector('button[type="submit"]');
const subscribeBtn = document.querySelector("#subscribeBtn");
const spinnerBtn = document.querySelector("#spinnerBtn");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  console.log(e);

  const email = emailInput.value.trim();
  const emailPatthern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

  emailError.textContent = "";
  emailError.classList.remove("text-success", "text-danger");

  let isValid = true;

  if (email === "") {
    emailError.textContent = "Email is required";
    console.log("email is required");
    emailError.classList.add("text-danger");
    return;
  } else if (!emailPatthern.test(email)) {
    emailError.textContent = "Please enter vaild email";
    emailError.classList.add("text-danger");
    return;
  }

  btn.disabled = true;
  spinnerBtn.classList.remove("d-none");
  subscribeBtn.classList.add("d-none");

  setTimeout(() => {
    if (isValid) {
      console.log("Email :", email);
      emailError.textContent = "Subscribed Successfully";
      emailError.classList.add("text-success");
      form.reset();
      btn.disabled = false;
      spinnerBtn.classList.add("d-none");
      subscribeBtn.classList.remove("d-none");
    }
  }, 3000);
});