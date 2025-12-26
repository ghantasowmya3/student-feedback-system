window.addEventListener("load", () => {

    // PAGE FADE IN
    document.body.style.opacity = "0";
    document.body.style.transition = "opacity 1.2s ease-in";
    setTimeout(() => {
        document.body.style.opacity = "1";
    }, 100);

    // HEADER SLIDE DOWN
    const header = document.querySelector("header");
    if (header) {
        header.style.transform = "translateY(-40px)";
        header.style.opacity = "0";
        header.style.transition = "all 0.8s ease-out";

        setTimeout(() => {
            header.style.transform = "translateY(0)";
            header.style.opacity = "1";
        }, 200);
    }

    // CARD POP EFFECT
    const cards = document.querySelectorAll(".feedback, .details, .message-box");
    cards.forEach((card, index) => {
        card.style.transform = "scale(0.9)";
        card.style.opacity = "0";
        card.style.transition = "all 0.6s ease-out";

        setTimeout(() => {
            card.style.transform = "scale(1)";
            card.style.opacity = "1";
        }, 400 + index * 200);
    });

});
