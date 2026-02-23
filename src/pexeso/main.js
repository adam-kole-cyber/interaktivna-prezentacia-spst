import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap';
import 'animate.css';
import 'sweetalert2/dist/sweetalert2.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import '@fontsource/inter/300.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/600.css';
import '@fontsource/poppins/600.css';
import '@fontsource/poppins/700.css';
import {dom, library} from "@fortawesome/fontawesome-svg-core";
import {faCogs, faRobot, faNetworkWired, faWarehouse, faMoneyBillTrendUp, faBolt, faLightbulb, faTruck, faGears, faLaptopCode, faServer,faMicrochip, faShippingFast} from "@fortawesome/free-solid-svg-icons";

import Swal from 'sweetalert2';

library.add(faCogs, faRobot, faNetworkWired, faBolt, faLightbulb, faTruck, faGears, faLaptopCode, faMicrochip, faShippingFast, faWarehouse, faMoneyBillTrendUp, faServer);
dom.watch();

let flippedCards = [];
let matchedCards = 0;
let boardWidth = 4;
let boardHeight = 4;
let gameMode;

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];    // vymení i za j
    }
}

function startGame(width, height, mode) {
    boardWidth = width;
    boardHeight = height;

    gameMode = mode ? "loga_jazyky" : "ikonky";
    let symbols;

    if(gameMode === "loga_jazyky") {    // voľba obrázkov alebo ikoniek
        const extension = "png";
        symbols = Array.from({length: 10}, (_, i) => `/${gameMode}/${i + 1}.${extension}`);

    }else{
        symbols = [                        // SYMBOLY ODBOROV
            "fa-solid fa-cogs",            // Strojarstvo
            "fa-solid fa-robot",           // Mechatronika
            "fa-solid fa-network-wired",   // IST
            "fa-solid fa-bolt",            // Elektrotechnika
            "fa-solid fa-laptop-code",       // Technické lýceum
            "fa-solid fa-warehouse",       // Logistika
            "fa-solid fa-money-bill-trend-up",      // Logistika
            "fa-solid fa-server",     // IST
            "fa-solid fa-microchip",       // Elektronika
            "fa-solid fa-shipping-fast"    // Doprava a logistika
        ];
    }

    let totalCards = width * height;
    let pairs = Math.floor(totalCards / 2);
    let cards = [...symbols.slice(0, pairs), ...symbols.slice(0, pairs)];   // ... znamená "rozbalenie" poľa. spraví z [["1", "2"]] -> ["1", "2"]

    shuffle(cards);
    document.getElementById("menu").style.display = "none";
    renderBoard(cards, width, height);
}

function renderBoard(cards, width, height) {
    const board = document.getElementById("gameBoard");
    board.innerHTML = "";
    board.classList.remove("mt-5", "mb-5", "d-none");
    board.style.gridTemplateColumns = `repeat(${width}, 1fr)`;
    board.style.gridTemplateRows = `repeat(${height}, 1fr)`;
    matchedCards = 0;
    flippedCards = [];

    cards.forEach((symbol, index) => {
        const card = document.createElement("div");
        card.classList.add("card");
        card.dataset.symbol = symbol;
        card.dataset.index = index;
        card.addEventListener("click", flipCard);
        board.appendChild(card);
    });
}

function flipCard() {
    if (flippedCards.length >= 2 || this.classList.contains("flipped")) return; // ochrana proti kliknutiu 2 krát na tú istu kartičku a zabránenie otočeniu viac ako 2 kartičkám naraz

    this.classList.add("flipped");  // označenie kartičky ako otočená

    if(gameMode === "loga_jazyky"){ // vizuálne otočenie kartičky
        this.style.backgroundImage = `url('${this.dataset.symbol}')`;
    }else{
        this.style.backgroundImage = "none";
        this.classList.add("d-flex", "justify-content-center", "align-items-center");
        this.innerHTML  = `<i class="${this.dataset.symbol} fa-3x"></i>`;
    }

    flippedCards.push(this);

    if (flippedCards.length === 2) {
        setTimeout(checkMatch, 1000);
    }
}

function checkMatch() {
    const [card1, card2] = flippedCards;
    if (card1.dataset.symbol === card2.dataset.symbol) {    // kontrola či sa zhodujú kartičky
        matchedCards += 2;
        if (matchedCards === boardWidth * boardHeight) {    // kontrola konca hry
            document.getElementById("gameBoard").innerHTML = "";
            document.getElementById("gameBoard").style.display = "none";
            document.getElementById("menu").style.display = "flex";

            Swal.fire({
                title: 'Hotovo!',
                theme: 'bootstrap-5',
                showClass: {
                    popup: `
                        animate__animated
                        animate__fadeInUp
                        animate__faster
                        `
                },
                hideClass: {
                    popup: `
                        animate__animated
                        animate__fadeOutDown
                        animate__faster
                        `
                },
                width: '30%',
                text: `Našiel si všetky páry pexesa!`,
                icon: 'success',
                confirmButtonText: 'Pokračovať'
            }).then(() => {
                location.reload();
            });
        }
    } else {
        setTimeout(() => {  // otočenie kartičiek na zadnú stranu
            card1.classList.remove("flipped");
            card2.classList.remove("flipped");
            card1.style.backgroundImage = "url('/logospstsnv-175x175.png')";
            card2.style.backgroundImage = "url('/logospstsnv-175x175.png')";
            card1.innerHTML = "";
            card2.innerHTML = "";

        }, 500);
    }
    flippedCards = [];
}

window.shuffle = shuffle;
window.startGame = startGame;
window.renderBoard = renderBoard;
window.flipCard = flipCard;
window.checkMatch = checkMatch;
