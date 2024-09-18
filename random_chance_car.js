function redirectToPage() {
    const randomNumber = Math.random();

    if (randomNumber <= 0.1) {
        window.location.href = "nothing_ghoul.html";
    } else {
        window.location.href = "nothing_dead.html"; 
    }
}