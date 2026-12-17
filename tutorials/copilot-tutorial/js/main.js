let bagCount = 0;
const count = document.querySelector("#bag-count");
const message = document.querySelector("#message");

document.querySelectorAll(".buy-row button").forEach((button) => {
    button.addEventListener("click", () => {
        bagCount += 1;
        count.textContent = bagCount;
        message.textContent = `${button.dataset.name} added to your bag.`;
        button.classList.remove("is-sparkling");
        void button.offsetWidth;
        button.classList.add("is-sparkling");
    });

    button.addEventListener("animationend", (event) => {
        if (event.animationName === "bag-sparkle") {
            button.classList.remove("is-sparkling");
        }
    });
});

const canShowCursorTrail = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let lastSparkle = 0;

if (canShowCursorTrail && !reduceMotion) {
    document.addEventListener("pointermove", (event) => {
        const now = performance.now();
        if (now - lastSparkle < 45) return;
        lastSparkle = now;

        const sparkle = document.createElement("span");
        sparkle.className = "cursor-sparkle";
        sparkle.setAttribute("aria-hidden", "true");
        sparkle.textContent = Math.random() > 0.5 ? "✦" : "✧";
        sparkle.style.left = `${event.clientX}px`;
        sparkle.style.top = `${event.clientY}px`;
        sparkle.addEventListener("animationend", () => sparkle.remove());
        document.body.append(sparkle);
    });
}
