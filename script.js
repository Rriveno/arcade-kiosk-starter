// Arcade Kiosk
// YOUR CODE goes below. Run it by opening index.html in Chrome, then open the Console (F12).

// console.log("Connected!");

const player = {      
    name: "Pixel Pat",
    tickets: 120,
    isPlaying: true
};          

// console.log(player);
// console.log(player.name);

// console.log(document.title);
// console.log(typeof document);

// const tickets = document.getElementById("tickets");
// console.log(tickets);
// console.log(typeof tickets);
// console.log(tickets.textContent);
// console.log(tickets.tagName);

// console.dir(tickets);

const statusBadge = document.querySelector(".status");    
const pageTitle = document.querySelector("h1");           

// console.log(topPrize.textContent);

// const typo = document.getElementById("tickets")
// console.log(typo);



//                      Kiosk Report


// function title (innerText) {
//     console.log(`=== ${innerText} ===`);
// };

// if (player.isPlaying === true) {
//     readyToPlay = "Ready to play";
// } else {
//     readytoPlay = "Not ready to play";
// };

const topPrize = document.querySelector(".prize");


// title("Kiosk Report");
// console.log(`Page: ${document.title}`);
// console.log(`Player: ${player.name}`);
// console.log(`Tickets: ${player.tickets}`);
// console.log(`Status: ${readyToPlay}`);
// console.log(`Top prize: ${topPrize.textContent}`);

// const coupon = document.querySelector("#coupon");
// if (coupon === null) {
//     console.error("Missing #coupon. Check the HTML.");
// } else {
//     console.log(`Coupon: ${coupon.textContent}`);
// }

//                        Day 2

// console.log(pageTitle.textContent);
pageTitle.textContent = "My Arcade"; 

// console.log(typeof tickets.textContent);
// console.log(tickets.textContent + 10);
// console.log(Number(tickets.textContent) + 10);

tickets.textContent = Number(tickets.textContent) + 30 

// statusBadge.textContent = "<strong>VIP</strong>";
// statusBadge.innerHTML = "<strong>VIP</strong>";

// console.log(statusBadge.textContent);
// console.log(statusBadge.innerHTML);

// const tickets = 
// document.getElementById("tickets");

tickets.textContent = Number(tickets.textContent) + 50 

if (tickets.textContent >= 200) {
    statusBadge.innerHTML = "<strong>Prize Unlocked!</strong>";
} else {
    statusBadge.innerHTML = "<strong>Keep Playing!</strong>";
}

const prizeBadge = document.querySelector(".top-prize");

prizeBadge.innerHTML = "<s>Giant Panda Plush</s> | SOLD OUT";

console.log(`Tickets now: ${tickets.textContent}`); 


// let body = document.querySelector("body")

// body.innerHTML = `<div>Hello Ryland</div>`



//                         Day 3


// tickets.classList.add("highlight");
// console.log(tickets.classList.contains("highlight"));
// tickets.classList.remove("highlight");
// console.log(tickets.classList.contains("highlight"));

const theme = "light";
if (theme === "light") {
    document.body.classList.add("light");
} else {
    document.body.classList.remove("light");
};

const header = document.querySelector(".kiosk-header");
const badge = document.createElement("p");
console.log(badge);
badge.textContent = `Theme: ${theme}`;
badge.classList.add("theme-badge");
header.append(badge);

const prizeList = document.getElementById("prize-list");
const newPrize = document.createElement("li");
const newPrizeTwo = document.createElement("li");
const newPrizeThree = document.createElement("li");
console.log(newPrize);
newPrize.textContent = `Figurine Pack`;
newPrizeTwo.textContent = `Deck of Cards`;
newPrizeThree.textContent = `Mystery Box`;
newPrize.classList.add("prize");
newPrizeTwo.classList.add("prize");
newPrizeThree.classList.add("prize");
prizeList.append(newPrize);
prizeList.append(newPrizeTwo);
prizeList.append(newPrizeThree);



tickets.setAttribute("title", "Tickets you can spend");
console.log(tickets.getAttribute("id"));

newPrize.setAttribute("title", "500");
newPrize.classList.add(`highlight`);
newPrizeTwo.setAttribute("title", "150");

const banner = document.getElementById("bonus-banner");
console.log(banner.hasAttribute(`hidden`));
banner.removeAttribute(`hidden`);
console.log(banner.hasAttribute(`hidden`));

const bonusBanner = document.querySelector(`#bonus-banner`);
bonusBanner.textContent = "Double Prize Night!"