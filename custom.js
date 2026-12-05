const goalButton = document.getElementById("goal-button");
const goalText = document.getElementById("goal-text");

if (goalButton && goalText) {
    goalButton.addEventListener("click", function () {
        const willShow = goalText.hidden;
        goalText.hidden = !willShow;
        goalButton.setAttribute("aria-expanded", String(willShow));
        goalButton.textContent = willShow
            ? "Hide my learning goal"
            : "Show my learning goal";
    });
}