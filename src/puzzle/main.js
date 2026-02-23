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

import Swal from 'sweetalert2';

var rows = 4;
var columns = 4;

var selectedTile = null;

function startGame (rows, columns, path) {
    let w;
    let h;
    let tile;

    //dieliky
    let pieces = [];
    for (let i = 1; i <= rows * columns; i++) {
        pieces.push(i.toString());
    }

    for (let i = pieces.length - 1; i > 0; i--) {   // premiešanie dielikov
        let j = Math.floor(Math.random() * (i + 1));
        [pieces[i], pieces[j]] = [pieces[j], pieces[i]];
    }


    const firstTile = document.createElement("img");
    firstTile.src = "/" + path + "/" + pieces[0] + ".png";

    firstTile.onload = () => {  // načítanie prveho dieliku aby sa správne vyrátali rozmeri plochy
        w = firstTile.clientWidth;
        h = firstTile.clientHeight;

        const root = document.documentElement; // :root

        root.style.setProperty('--board-width', (w * columns) + 'px');  // výpočet rozmerov
        root.style.setProperty('--board-height', (h * rows) + 'px');

        createBoard(rows, columns, w, h);   // vytvorenie plochy s danými rozmermi
    };

    document.getElementById("measure").append(firstTile);

    for (let i = 0; i < pieces.length; i++) {   // zobrazenie dielikov
        const tile = document.createElement("img");
        tile.src = "/" + path + "/" + pieces[i] + ".png";
        tile.setAttribute("data-id", pieces[i]);
        tile.addEventListener("click", tileClick);
        document.getElementById("pieces").append(tile);
    }

    document.getElementById("menu").style.display = "none";
    document.getElementById("game").style.display = "block";
}

function createBoard(rows, columns, w, h) {
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < columns; c++) {
            const tile = document.createElement("img");
            tile.src = "/blank.png";
            tile.setAttribute("data-position", r * columns + c + 1);

            tile.classList.add("tile");
            tile.style.width = w + "px";
            tile.style.height = h + "px";

            tile.addEventListener("click", tileClick);
            document.getElementById("board").append(tile);
        }
    }
}

function tileClick() {
    if (!selectedTile) {    // voľba dieliku
        selectedTile = this;
        selectedTile.classList.add("selected");
    } else {    // výmena obrázkov
        let tempSrc = selectedTile.src;
        selectedTile.src = this.src;
        this.src = tempSrc;

        selectedTile.classList.remove("selected");
        selectedTile = null;

        checkIfSolved();
    }
}

function checkIfSolved() {
    const board = document.getElementById("board");
    const tiles = board.getElementsByTagName("img");

    for (let i = 0; i < tiles.length; i++) {
        const expected = tiles[i].getAttribute("data-position");    // kontrola či je dielik tam kde by mal byť
        const actualSrc = tiles[i].src;
        if (!actualSrc.includes(expected + ".png")) {
            return;
        }
    }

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
        text: `Poskladal si puzzle správne!`,
        icon: 'success',
        confirmButtonText: 'Pokračovať'
    }).then(() => {
        location.reload();
    });
}

window.startGame = startGame;
window.tileClick = tileClick;
window.createBoard = createBoard;
window.checkIfSolved = checkIfSolved;
