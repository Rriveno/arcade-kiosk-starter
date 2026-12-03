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

function checkTickets() {
    if (tickets.textContent >= 250) {
        statusBadge.innerHTML = "<strong>Jackpot!</strong>"
    } else if(tickets.textContent >= 200) {
        statusBadge.innerHTML = "<strong>Prize Unlocked!</strong>";
    } else {
        statusBadge.innerHTML = "<strong>Keep Playing!</strong>";
    }
}

checkTickets()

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


//                         Day 4

// function sayHi() {
//     console.log(`Clicked!`);
// };
// pageTitle.addEventListener(`click`, sayHi);

theme-badge.removeAttribute(`disabled`);
theme-badge.setAttribute(`title`, `Switch light and dark`);

function switchTheme() {
    document.body.classList.toggle(`light`);
    if (document.body.classList.contains(`light`)) {
        badge.textContent = `Theme: light`
    } else {
        badge.textContent = `Theme: dark`
}
}
theme-badge.addEventListener(`click`, switchTheme);

function glowOn() {
    tickets.classList.add("highlight");
}
function glowOff() {
    tickets.classList.remove("highlight");
}
tickets.addEventListener("mouseover", glowOn);
tickets.addEventListener("mouseout", glowOff);

function bannerHidden() {
    banner.setAttribute("hidden", "");
}

banner.addEventListener("dblclick", bannerHidden);

//         Ticket Machine

const playerCardLeft = document.querySelector(`.player-card`)
const ticketAdd = document.createElement(`p`)
ticketAdd.textContent = `+10 Tickets`
ticketAdd.classList.add(`theme-button`)
playerCardLeft.append(ticketAdd)

function addTickets() {
    // console.log(`Function addTickets was called`)
    tickets.textContent = Number(tickets.textContent) + 10
    checkTickets()
}

ticketAdd.addEventListener("click", addTickets)

const ticketSubtract = document.createElement(`p`)
ticketSubtract.textContent = `-10 Tickets`
ticketSubtract.classList.add(`theme-button`)
playerCardLeft.append(ticketSubtract)

function subtractTickets() {
    if (tickets.textContent > 1){
        // console.log(`Function addTickets was called`)
        tickets.textContent = Number(tickets.textContent) - 10
    } else {
        console.error(`Insufficient tickets to subtract`)
    }
    checkTickets()
}

ticketSubtract.addEventListener("click", subtractTickets)

if (tickets >=250) {
    statusBadge.textContent = "<strong>Jackpot!</strong>";
}