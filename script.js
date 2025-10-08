const hamburger = document.querySelector("#hamburger"),
  menu = document.querySelector("#menu"),
  links = document.querySelectorAll("#link"),
  faSolid = document.querySelectorAll(".fa-solid")[1];

hamburger.addEventListener("click", () => {
  menu.classList.toggle("hidden");

  if (faSolid.classList.contains("fa-bars")) {
    faSolid.classList.remove("fa-bars");
    faSolid.classList.add("fa-xmark");
  } else {
    faSolid.classList.remove("fa-xmark");
    faSolid.classList.add("fa-bars");
  }
});

links.forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.toggle("hidden");

    if (faSolid.classList.contains("fa-bars")) {
      faSolid.classList.remove("fa-bars");
      faSolid.classList.add("fa-xmark");
    } else {
      faSolid.classList.remove("fa-xmark");
      faSolid.classList.add("fa-bars");
    }
  });
});

$(document).ready(function () {
  $(".owl-carousel").owlCarousel({
    items: 4,
    margin: 32,
    loop: true,
    autoplay: true,
    autoplayTimeout: 2000,
    responsive: {
      0: {
        items: 1,
      },
      768: {
        items: 2,
      },
      992: {
        items: 3,
      },
      1200: {
        items: 4,
      },
    },
  });
});
