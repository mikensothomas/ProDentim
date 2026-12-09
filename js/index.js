document.addEventListener("DOMContentLoaded", () => {

    const button = document.querySelector(".cta-button");

    if (button) {
        button.addEventListener("click", () => {
            console.log("AquaSculpt CTA clicked");
        });
    }

});
