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
import Chart from 'chart.js/auto';

let currentStep = 1;
const totalSteps = 6;
let answers = {};
let charts = {};


const surveyContainer = document.getElementById('surveyContainer');
const resultsContainer = document.getElementById('resultsContainer');
const progressBar = document.getElementById('progressBar');
const currentStepSpan = document.getElementById('currentStep');
const btnBack = document.getElementById('btnBack');
const btnNext = document.getElementById('btnNext');
const steps = document.querySelectorAll('.step');

// Inicializovanie
document.addEventListener('DOMContentLoaded', () => {
    // Resetovanie odpovedí pri načítaní stránky
    sessionStorage.removeItem('currentAnswers');
    answers = {};

    setupEventListeners();
});

function setupEventListeners() {

    document.querySelectorAll('.answer-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const name = this.getAttribute('data-name');
            const value = this.getAttribute('data-value');

            this.parentElement.querySelectorAll('.answer-btn').forEach(b => {
                b.classList.remove('selected');
            });

            this.classList.add('selected');

            answers[name] = value;

            btnNext.disabled = false;
        });
    });

    btnBack.addEventListener('click', previousStep);
    btnNext.addEventListener('click', nextStep);

    document.getElementById('btnDownload').addEventListener('click', downloadResults);
    document.getElementById('btnClear').addEventListener('click', clearData);
    document.getElementById('btnNewSurvey').addEventListener('click', newSurvey);
    document.getElementById('btnShowCharts').addEventListener('click', toggleCharts);
}

function nextStep() {
    if (currentStep < totalSteps) {
        currentStep++;
        showStep(currentStep);
    } else {
        submitSurvey();
    }
}

function previousStep() {
    if (currentStep > 1) {
        currentStep--;
        showStep(currentStep);
    }
}

function showStep(step) {

    steps.forEach(s => s.classList.remove('active'));

    steps[step - 1].classList.add('active');

    const progress = (step / totalSteps) * 100;
    progressBar.style.width = progress + '%';
    currentStepSpan.textContent = step;

    btnBack.disabled = step === 1;

    // Kontrolovanie ci ma otazka odpoved
    const currentStepElement = steps[step - 1];
    const questionName = currentStepElement.querySelector('.answer-btn').getAttribute('data-name');
    btnNext.disabled = !answers[questionName];

    // Aktualizovanie textu tlacidla
    if (step === totalSteps) {
        btnNext.textContent = 'Odoslať ✓';
    } else {
        btnNext.textContent = 'Ďalej →';
    }

    // Obnovenie vybranej odpovedi
    if (answers[questionName]) {
        currentStepElement.querySelectorAll('.answer-btn').forEach(btn => {
            if (btn.getAttribute('data-value') === answers[questionName]) {
                btn.classList.add('selected');
            }
        });
    }
}

function submitSurvey() {
    answers.timestamp = new Date().toISOString();

    // Dostanie odpovedi
    let responses = JSON.parse(localStorage.getItem('surveyResponses') || '[]');
    responses.push(answers);

    // Ulozenie dat do localStorage
    localStorage.setItem('surveyResponses', JSON.stringify(responses));

    Swal.fire({
        icon: 'success',
        title: 'Ďakujeme!',
        text: 'Vaša odpoveď bola úspešne odoslaná.',
        confirmButtonColor: '#1D4ED8'
    }).then(() => {
        showResults();
    });
}

function showResults() {
    surveyContainer.style.display = 'none';
    resultsContainer.classList.add('active');

    const responses = JSON.parse(localStorage.getItem('surveyResponses') || '[]');

    if (responses.length === 0) {
        Swal.fire({
            icon: 'info',
            title: 'Žiadne dáta',
            text: 'Zatiaľ nie sú k dispozícii žiadne odpovede.',
            confirmButtonColor: '#1D4ED8'
        });
        return;
    }

    // Update statistics
    updateStatistics(responses);

    // Obnovenie sekcie grafov
    document.getElementById('chartsSection').classList.remove('active');
    document.getElementById('btnShowCharts').textContent = 'Zobraziť grafy';

    // Vymazanie existujucich grafov
    Object.values(charts).forEach(chart => {
        if (chart) chart.destroy();
    });
    charts = {};
}

function updateStatistics(responses) {
    const total = responses.length;
    document.getElementById('totalResponses').textContent = total;

    // Vypočítajte percent
    const interested = responses.filter(r => r.study === 'Áno').length;
    const interestPercent = Math.round((interested / total) * 100);
    document.getElementById('interestPercent').textContent = interestPercent + '%';

    // Najdenie najpopularnejsieho odboru
    const fieldCounts = {};
    responses.forEach(r => {
        if (r.field && r.field !== 'Neviem' && r.field !== 'Ani jeden') {
            fieldCounts[r.field] = (fieldCounts[r.field] || 0) + 1;
        }
    });

    let topField = '-';
    let maxCount = 0;
    Object.keys(fieldCounts).forEach(field => {
        if (fieldCounts[field] > maxCount) {
            maxCount = fieldCounts[field];
            topField = field;
        }
    });

    document.getElementById('topField').textContent = topField;
}

function createCharts(responses) {
    const colors = [
        '#1D4ED8', '#3B82F6', '#60A5FA', '#93C5FD',
        '#DC2626', '#F87171', '#059669', '#10B981',
        '#7C3AED', '#A78BFA', '#F59E0B', '#FBBF24',
        '#EC4899', '#F472B6', '#06B6D4', '#22D3EE'
    ];

    // Vymazanie existujucich grafov
    Object.values(charts).forEach(chart => {
        if (chart) chart.destroy();
    });

    // Graf 1
    const studyData = countAnswers(responses, 'study');
    charts.study = new Chart(document.getElementById('chartStudy'), {
        type: 'pie',
        data: {
            labels: Object.keys(studyData),
            datasets: [{
                data: Object.values(studyData),
                backgroundColor: ['#1D4ED8', '#DC2626', '#F59E0B']
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });

    // Graf 2
    const fieldData = countAnswers(responses, 'field');
    charts.field = new Chart(document.getElementById('chartField'), {
        type: 'bar',
        data: {
            labels: Object.keys(fieldData),
            datasets: [{
                label: 'Počet odpovedí',
                data: Object.values(fieldData),
                backgroundColor: ['#DC2626', '#F87171', '#EF4444', '#FCA5A5', '#FEE2E2', '#7C3AED']
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        stepSize: 1
                    }
                }
            }
        }
    });

    // Graf 3
    const sourceData = countAnswers(responses, 'source');
    charts.source = new Chart(document.getElementById('chartSource'), {
        type: 'doughnut',
        data: {
            labels: Object.keys(sourceData),
            datasets: [{
                data: Object.values(sourceData),
                backgroundColor: ['#059669', '#10B981', '#34D399', '#6EE7B7', '#A7F3D0']
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });

    // Graf 4
    const termsData = countAnswers(responses, 'terms');
    charts.terms = new Chart(document.getElementById('chartTerms'), {
        type: 'bar',
        data: {
            labels: Object.keys(termsData),
            datasets: [{
                label: 'Počet odpovedí',
                data: Object.values(termsData),
                backgroundColor: ['#7C3AED', '#8B5CF6', '#A78BFA', '#C4B5FD', '#DDD6FE', '#EDE9FE']
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        stepSize: 1
                    }
                }
            }
        }
    });

    // Graf 5
    const levelData = countAnswers(responses, 'level');
    charts.level = new Chart(document.getElementById('chartLevel'), {
        type: 'polarArea',
        data: {
            labels: Object.keys(levelData),
            datasets: [{
                data: Object.values(levelData),
                backgroundColor: ['#F59E0B', '#FBBF24', '#FCD34D', '#FDE68A']
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });

    // Graf 6
    const interestData = countAnswers(responses, 'interest');
    charts.interest = new Chart(document.getElementById('chartInterest'), {
        type: 'bar',
        data: {
            labels: Object.keys(interestData),
            datasets: [{
                label: 'Počet odpovedí',
                data: Object.values(interestData),
                backgroundColor: ['#EC4899', '#F472B6', '#F9A8D4', '#FBCFE8', '#FCE7F3']
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            indexAxis: 'y',
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                x: {
                    beginAtZero: true,
                    ticks: {
                        stepSize: 1
                    }
                }
            }
        }
    });
}

function countAnswers(responses, field) {
    const counts = {};
    responses.forEach(r => {
        const value = r[field];
        if (value) {
            counts[value] = (counts[value] || 0) + 1;
        }
    });
    return counts;
}

function downloadResults() {
    const responses = JSON.parse(localStorage.getItem('surveyResponses') || '[]');

    if (responses.length === 0) {
        Swal.fire({
            icon: 'warning',
            title: 'Žiadne dáta',
            text: 'Nie sú k dispozícii žiadne dáta na stiahnutie.',
            confirmButtonColor: '#1D4ED8'
        });
        return;
    }

    const csv = convertToCSV(responses);

    // Vytvorenie stiahnutia
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);

    link.setAttribute('href', url);
    link.setAttribute('download', 'anketa_vysledky.csv');
    link.style.visibility = 'hidden';

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    Swal.fire({
        icon: 'success',
        title: 'Úspešné stiahnutie!',
        text: 'Výsledky boli stiahnuté.',
        confirmButtonColor: '#1D4ED8'
    });
}

function convertToCSV(data) {
    if (data.length === 0) return '';

    const headers = Object.keys(data[0]);
    const csvRows = [];

    // Pridanie hlavicky
    csvRows.push(headers.join(','));

    // Pridanie dat
    data.forEach(row => {
        const values = headers.map(header => {
            const value = row[header] || '';
            return `"${value}"`;
        });
        csvRows.push(values.join(','));
    });

    return csvRows.join('\n');
}

function clearData() {
    Swal.fire({
        title: 'Naozaj chcete vymazať všetky dáta?',
        text: 'Táto akcia je nezvratná!',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#DC2626',
        cancelButtonColor: '#6B7280',
        confirmButtonText: 'Áno, vymazať!',
        cancelButtonText: 'Zrušiť'
    }).then((result) => {
        if (result.isConfirmed) {
            localStorage.removeItem('surveyResponses');

            Swal.fire({
                icon: 'success',
                title: 'Vymazané!',
                text: 'Všetky dáta boli vymazané.',
                confirmButtonColor: '#1D4ED8'
            }).then(() => {
                location.reload();
            });
        }
    });
}

function toggleCharts() {
    const chartsSection = document.getElementById('chartsSection');
    const btnShowCharts = document.getElementById('btnShowCharts');

    if (chartsSection.classList.contains('active')) {
        chartsSection.classList.remove('active');
        btnShowCharts.textContent = 'Zobraziť grafy';
    } else {
        chartsSection.classList.add('active');
        btnShowCharts.textContent = 'Skryť grafy';

        // Vytvorenie grafov
        const responses = JSON.parse(localStorage.getItem('surveyResponses') || '[]');
        if (responses.length > 0 && Object.keys(charts).length === 0) {
            createCharts(responses);
        }
    }
}

function newSurvey() {
    answers = {};
    currentStep = 1;
    sessionStorage.removeItem('currentAnswers');

    resultsContainer.classList.remove('active');
    surveyContainer.style.display = 'block';

    showStep(1);

    // Resetovanie selekcie odpovedi
    document.querySelectorAll('.answer-btn').forEach(btn => {
        btn.classList.remove('selected');
    });
}

// Auto ulozenie odpovedi
window.addEventListener('beforeunload', () => {
    if (Object.keys(answers).length > 0) {
        sessionStorage.setItem('currentAnswers', JSON.stringify(answers));
    }
});