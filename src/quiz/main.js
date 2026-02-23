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

const questions = {
    historia: [
        {
            question: "V ktorom roku sa otvoril na Strednej priemyselnej škole v Spišskej Novej Vsi nový študijný odbor strojárstvo?",
            answers: {
                "1960": "false",
                "1962": "true",
                "1965": "false",
                "1967": "false"
            }
        },
        {
            question: "Kedy bola Stredná priemyselná škola strojnícka v Spišskej Novej Vsi oficiálne otvorená?",
            answers: {
                "1. september 1980": "false",
                "1. september 1981": "true",
                "30. jún 1981": "false",
                "27. november 1981": "false"
            }
        },
        {
            question: "Koľko tried denného štúdia mala škola pri svojom otvorení v roku 1981?",
            answers: {
                "6 tried": "false",
                "8 tried": "true",
                "10 tried": "false",
                "12 tried": "false"
            }
        },
        {
            question: "Kedy bola dokončená prístavba školy?",
            answers: {
                "1987": "false",
                "1988": "false",
                "1989": "true",
                "1990": "false"
            }
        },
        {
            question: "Kedy bol slávnostne otvorený športový areál školy?",
            answers: {
                "11. októbra 2017": "false",
                "11. októbra 2018": "false",
                "11. októbra 2019": "true",
                "11. októbra 2020": "false"
            }
        },
        {
            question: "V ktorom roku sa škola stala Technickou akadémiou?",
            answers: {
                "2010": "false",
                "2011": "false",
                "2012": "true",
                "2013": "false"
            }
        },
        {
            question: "Kedy nadobudla škola názov Stredná priemyselná škola technická (SPŠT)?",
            answers: {
                "1. september 2019": "false",
                "1. september 2020": "true",
                "1. január 2020": "false",
                "31. december 2020": "false"
            }
        },
        {
            question: "Koľko tried denného štúdia mala škola v školskom roku 1987/1988?",
            answers: {
                "10 tried": "false",
                "12 tried": "false",
                "14 tried": "false",
                "16 tried": "true"
            }
        }
    ],

    studijne_odbori: [
        {
            question: "Kedy začali na škole študovať prví mechatronici?",
            answers: {
                "1993": "false",
                "1994": "false",
                "1995": "true",
                "1996": "false"
            }
        },
        {
            question: "Kedy bol otvorený nový študijný odbor technické lýceum?",
            answers: {
                "1999": "false",
                "2000": "false",
                "2001": "true",
                "2002": "false"
            }
        },
        {
            question: "Kedy sa na škole začal vyučovať odbor elektrotechnika – počítačové systémy a siete?",
            answers: {
                "2008/2009": "false",
                "2009/2010": "false",
                "2010/2011": "true",
                "2011/2012": "false"
            }
        },
        {
            question: "V ktorom školskom roku sa otvoril študijný odbor informačné a sieťové technológie?",
            answers: {
                "2014/2015": "false",
                "2015/2016": "false",
                "2016/2017": "true",
                "2017/2018": "false"
            }
        },
        {
            question: "Na aký odbor bolo v roku 1994 zamerané štúdium strojárstva?",
            answers: {
                "Technická informatika": "false",
                "Technický manažment": "true",
                "Automobilová výroba": "false",
                "Mechatronika": "false"
            }
        }
    ],

    skola_dnes: [
        {
            question: "V ktorom roku bolo otvorené Centrum odborného vzdelávania a prípravy (COVaP)?",
            answers: {
                "2007": "false",
                "2008": "false",
                "2009": "true",
                "2010": "false"
            }
        },
        {
            question: "Koľko počítačov majú žiaci a učitelia v súčasnosti k dispozícii?",
            answers: {
                "250": "false",
                "320": "false",
                "380": "true",
                "400": "false"
            }
        },
        {
            question: "Aká je rýchlosť optického pripojenia školy?",
            answers: {
                "2 × 500 Mb/s": "false",
                "1 × 1 Gb/s": "false",
                "2 × 1 Gb/s": "true",
                "4 × 1 Gb/s": "false"
            }
        },
        {
            question: "Koľko študijných odborov ponúka škola v súčasnosti?",
            answers: {
                "4": "false",
                "5": "false",
                "6": "true",
                "7": "false"
            }
        },
        {
            question: "Koľko vyučovacích hodín týždenne sa odučilo v školskom roku 2024/2025?",
            answers: {
                "957": "false",
                "987": "false",
                "1020": "false",
                "1057": "true"
            }
        },
        {
            question: "Koľko žiakov sa vzdelávalo v školskom roku 2024/2025?",
            answers: {
                "412": "false",
                "464": "true",
                "513": "false",
                "520": "false"
            }
        },
        {
            question: "Koľko pedagogických zamestnancov zabezpečuje výučbu?",
            answers: {
                "40": "false",
                "42": "false",
                "44": "true",
                "46": "false"
            }
        }
    ],

    cov: [
        {
            question: "Kedy bolo otvorené Centrum odborného vzdelávania pre strojárstvo pri SPŠT?",
            answers: {
                "2007": "false",
                "2008": "false",
                "2009": "true",
                "2010": "false"
            }
        },
        {
            question: "Ktorá z týchto firiem prispela k zriadeniu COV?",
            answers: {
                "Embraco Slovakia": "true",
                "Apple": "false",
                "Microsoft": "false",
                "Tesla": "false"
            }
        },
        {
            question: "Ktorá učebňa nepatrí medzi súčasť COV?",
            answers: {
                "Mechatronika": "false",
                "Programovanie CNC strojov": "false",
                "Kuchárske umenie": "true",
                "Digitálne technológie": "false"
            }
        },
        {
            question: "Cieľom COV je:",
            answers: {
                "Zlepšiť praktické odborné vzdelávanie": "true",
                "Vyučovať len teóriu": "false",
                "Organizovať športové súťaže": "false",
                "Poskytovať ubytovanie žiakom": "false"
            }
        },
        {
            question: "Ktoré pracovisko nepatrí medzi pracoviská COV?",
            answers: {
                "Metrológia": "false",
                "Počítačová grafika": "false",
                "Elektrotechnika": "false",
                "Umenie a dizajn": "true"
            }
        },
        {
            question: "Na začiatku budovania COV sa SPŠT dohodla o spolupráci s:",
            answers: {
                "Embraco Slovakia": "true",
                "KIA Slovakia": "false",
                "Peugeot": "false",
                "Getrag Ford": "false"
            }
        }
    ]
};


let currentCategory = "";
let currentQuestionIndex = 0;
let score = 0;

function selectCategory(category) {
    currentCategory = category;
    currentQuestionIndex = 0;
    score = 0;

    document.getElementById("category-screen").classList.add("d-none");
    document.getElementById("quiz-screen").classList.remove("d-none");

    showQuestion();
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

function showQuestion() {
    const q = questions[currentCategory][currentQuestionIndex]; // ukladanie stavu (momentálna otázka)
    document.getElementById("question").textContent = q.question;

    const answersDiv = document.getElementById("answers");
    answersDiv.innerHTML = "";

    const row = document.createElement("div");
    row.className = "row gx-2 gy-3 justify-content-center";

    // Prevod objektu na pole
    let answersArray = Object.entries(q.answers);

    // Premiešanie odpovedí
    shuffleArray(answersArray);

    answersArray.forEach(([text, value], index) => {
        const col = document.createElement("div");
        col.className = "col-sm-6 col-md-5 d-flex flex-column align-items-center";

        const btn = document.createElement("button");
        btn.className = "btn text-white w-75";
        btn.textContent = text;

        btn.onclick = () => checkAnswer(value);

        const colors = ["#ffd42e", "#aaa5ff", "#60c4ff", "#ffd42e"];
        btn.style.backgroundColor = colors[index % colors.length];

        col.appendChild(btn);
        row.appendChild(col);
    });

    answersDiv.appendChild(row);
}

function checkAnswer(selectedValue) {
    if (selectedValue === "true") {
        score++;
    }

    currentQuestionIndex++;

    if (currentQuestionIndex < questions[currentCategory].length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    const total = questions[currentCategory].length;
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
        text: `Tvoj výsledok je ${score} z ${total}`,
        icon: 'info',
        confirmButtonText: 'Pokračovať'
    }).then(() => {
        document.getElementById("quiz-screen").classList.add("d-none");
        restart();
    });
}

function restart() {
    document.getElementById("category-screen").classList.remove("d-none");
    document.getElementById("quiz-screen").classList.add("d-none");
}

window.selectCategory = selectCategory;
window.shuffleArray = shuffleArray;
window.showQuestion = showQuestion;
window.checkAnswer = checkAnswer;
window.showResult = showResult;
window.restart = restart;