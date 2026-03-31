// Tag switching effect
const tags = document.querySelectorAll(".tags span");

tags.forEach(tag => {
    tag.addEventListener("click", () => {
        document.querySelector(".tags .active").classList.remove("active");
        tag.classList.add("active");
    });
})
const btn = document.querySelector(".scroll-top");

btn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
