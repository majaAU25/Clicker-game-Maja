let points = 0;
let pointsPerClick = 1;
let cost1 = 50;
let cost2 = 300;
let cost3 = 800;

const knapp = document.getElementById("klick-knapp");
const pointsText = document.getElementById("points");
const upgrade1 = document.getElementById("buy-upgrade-1");
const costText1 = document.getElementById("cost-1");
const upgrade2 = document.getElementById("buy-upgrade-2");
const costText2 = document.getElementById("cost-2");
const upgrade3 = document.getElementById("buy-upgrade-3");
const costText3 = document.getElementById("cost-3");


knapp.addEventListener("click", function() {
    points = points + pointsPerClick;
    pointsText.textContent = points;
});


upgrade1.addEventListener("click", function () {
    if (points >= cost1) {
        points = points - cost1;
        pointsPerClick = pointsPerClick + 1;
        cost1 = Math.round(cost1 * 1.5);

        pointsText.textContent = points;
        costText1.textContent = cost1;
    }
})


upgrade2.addEventListener("click", function () {
    if (points >= cost2) {
        points = points - cost2;
        pointsPerClick = pointsPerClick + 5;
        cost2 = Math.round(cost2 * 1.5);

        pointsText.textContent = points;
        costText2.textContent = cost2;
    }
})

upgrade3.addEventListener("click", function () {
    if (points >= cost3) {
        points = points - cost3;
        pointsPerClick = pointsPerClick + 10;
        cost3 = Math.round(cost3 * 1.5);

        pointsText.textContent = points;
        costText3.textContent = cost3;
    }
})

