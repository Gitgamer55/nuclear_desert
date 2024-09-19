function redirectToPageGun() {
    const randomNumber = Math.random();

    if (randomNumber <= 0.8) {
        window.location.href = "feel_the_power.html";
    } else {
        window.location.href = "die_gun.html"; 
    }
}