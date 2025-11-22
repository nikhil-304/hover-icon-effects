const cursor = document.querySelector(".cursor");
const nameBox = document.querySelector(".name-box");

const images = document.querySelectorAll(".profile-images .img");

images.forEach((img) => {
  img.addEventListener("mouseenter", () => {
    gsap.to(img, {
      width: 140,
      height: 140,
      duration: 0.5,
      ease: "power4.out",
    });
  });

  img.addEventListener("mouseleave", () => {
    gsap.to(img, {
      width: 70,
      height: 70,
      duration: 0.5,
      ease: "power4.out",
    });
  });

  const image = img.querySelector("img");
  img.addEventListener("mouseenter", () => {
    nameBox.textContent = image.alt;
  });
  img.addEventListener("mouseleave", () => {
    nameBox.textContent = "Nikhil";
  });
});

nameBox.addEventListener("mouseenter", () => {
  nameBox.textContent = "Nikhil";
});

document.addEventListener("mousemove", (e) => {
  gsap.to(cursor, {
    x: e.clientX + 10,
    y: e.clientY + 10,
    duration: 0.2,
    ease: "power2.out",
  });
  gsap.to(nameBox, {
    x: e.clientX + 60,
    y: e.clientY + 35,
    duration: 0.4,
    ease: "power2.out",
  });
});
