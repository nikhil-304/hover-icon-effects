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
});
