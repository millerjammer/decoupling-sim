// js/impedance.js
import Chart from 'chart.js/auto';
import { capacitors } from './globals.js';

export const chart = new Chart(document.getElementById("impedanceChart"), {
    type: 'line',
    data: { labels: [], datasets: [{ label: 'Z (Ω)', data: [], borderColor: 'cyan' }] },
    options: { scales: { x: { type: 'logarithmic' }, y: { type: 'logarithmic' } } }
});

export function calculateImpedance(freq) {
    let omega = 2 * Math.PI * freq;
    let Zinv = 0;
    capacitors.forEach(c => {
        const C = c.userData.value;
        const ESR = c.userData.esr;
        const ESL = c.userData.esl;
        const Zc = 1 / (omega * C);
        const Zl = omega * ESL;
        const Z = Math.sqrt((Zc - Zl) ** 2 + ESR ** 2);
        Zinv += 1 / Z;
    });
    return capacitors.length ? 1 / Zinv : 1e6;
}

export function updateChart() {
    const f = [], d = [];
    for (let x = 1e3; x <= 1e9; x *= 1.2) {
        f.push(x);
        d.push(calculateImpedance(x));
    }
    chart.data.labels = f;
    chart.data.datasets[0].data = d;
    chart.update();
}