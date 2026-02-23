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

document.getElementById('year').textContent = new Date().getFullYear();

function showPopUp(name){
    const data = {
        'IST': {title:'Informačné a sieťové technológie', text:'<br><p>Počítačové siete a servery s <strong>Cisco certifikáciou CCNA</strong>.<br></p>' +
                '<div class="d-flex flex-row"><strong>Programovacie jazyky: </strong>' +
                '<ul style="list-style:none; text-align:left"><li>C</li><li>Python</li><li>Java</li><li>C#</li></ul></div>' +
                '<div class="d-flex flex-row"><strong>Tvorba webových stránok:</strong>' +
                '<ul style="list-style:none; text-align:left"><li>HTML</li><li>CSS</li><li>Bootstrap</li><li>PHP</li><li>JavaScript</li></ul></div></div>'},

        'MET': {title:'Mechatronika', text:'<br><p>Praktické zručnosti si žiaci osvoja na <strong>modulárnom výrobnom systéme</strong>.</p>' +
                '<div class="d-flex flex-row"><strong>Možnosť programovať: </strong>' +
                '<ul style="list-style:none; text-align:left"><li>PC</li><li>PLC automaty</li><li>mikroprocesory</li><li>CNC stroje</li><li>priemyselné roboty</li><li>malé komerčné roboty</li></ul></div></div>'
        },

        'ELE': {title:'Elektrotechnika', text:'<br><p>Navrhovanie, stavanie a programovanie zariadení s <strong>mikrokontrolérmi a mikropočítačmi</strong>.</p>' +
                '<div class="d-flex flex-row"><strong>Vedomosti v oblastiach: </strong>' +
                '<ul style="list-style:none; text-align:left"><li>Internet vecí (IoT)</li><li>3D technológie</li><li>Počítačová grafika</li><li>Elektrotechnika</li><li>Elektronika</li><li>Smart technológie</li></ul></div>'},

        'STR': {title:'Strojárstvo', text:'<br><p>Pripravujeme odborníkov, ktorí ovládnu CNC stroje, <strong>počítačovú grafiku</strong> a <strong>grafické technológie</strong>.</p>' +
                '<div class="d-flex flex-row"><strong>PC grafika: </strong>' +
                '<ul style="list-style:none; text-align:left"><li>AutoCAD</li><li>Inventor</li><li>Cinema 4D</li><li>Tvorba technickej dokumentácie</li><li>Reklamná grafika a počítačové animácie</li><li>Smart technológie</li></ul></div>'},

        'LOG': {title:'Logistika', text:'<br><p>Získajte praktické zručnosti v <strong>logistike</strong>, <strong>ekonomike</strong> a <strong>manažmente</strong>.</p>' +
                '<div class="d-flex flex-row"><strong>Vedomosti v oblastiach: </strong>' +
                '<ul style="list-style:none; text-align:left"><li>Ekonomika</li><li>Účtovníctvo</li><li>Technika administratívy</li><li>Marketing</li><li>Manažment</li><li>Angličtina</li><li>Nemčina</li></ul></div></div>'},

        'TEL': {title:'Technické lýceum', text:'<br><p>Nosným predmetom v odbore je programovanie – <strong>až 8 vyučovacích hodín týždenne za 4 roky štúdia</strong>.</p>' +
                '<div class="d-flex flex-row"><strong>Programovacie jazyky: </strong>' +
                '<ul style="list-style:none; text-align:left"><li>C</li><li>Python</li><li>Java</li><li>C#</li></ul></div>' +
                '<div class="d-flex flex-row"><strong>Databázové systémy: </strong>' +
                '<ul style="list-style:none; text-align:left"><li>MySQL</li><li>MongoDB</li></ul></div>'}
    };

    const clicked = data[name] || {title: name, text: 'Takýto odbor neexistuje.'};  //Ošetrenie chýb

    Swal.fire({
        position: 'center',
        title: clicked.title,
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
        html: `<div style="text-align:left">
                    ${clicked.text}
               </div>`,
        showCloseButton: true,
        showConfirmButton: false,
        background:'#ffffff', color:'#0f172a'
    });
}

window.showPopUp = showPopUp;
