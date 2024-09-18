function redirectToPage() {
    const randomNumber = Math.random();

    if (randomNumber <= 0.9) {
        window.location.href = "survive.html";
    } else {
        window.location.href = "die.html"; 
    }
}