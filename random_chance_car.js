function redirectToPage() {
    const randomNumber = Math.random();

    if (randomNumber <= 0.3) {
        window.location.href = "survive.html";
    } else {
        window.location.href = "die_journey.html"; 
    }
}