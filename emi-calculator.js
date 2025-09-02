// emi-calculator.js
let loanType = 'home';
function setLoanType(type) {
    loanType = type;
    document.getElementById('homeBtn').classList.remove('active');
    document.getElementById('personalBtn').classList.remove('active');
    document.getElementById('carBtn').classList.remove('active');
    document.getElementById(type+'Btn').classList.add('active');
    // Optionally, set different defaults for each loan type
    if(type === 'home') {
        setValues(5000000, 9, 20);
    } else if(type === 'personal') {
        setValues(300000, 12, 5);
    } else if(type === 'car') {
        setValues(800000, 10, 7);
    }
}
function setValues(amount, rate, tenure) {
    document.getElementById('loanAmount').value = amount;
    document.getElementById('loanAmountSlider').value = amount;
    document.getElementById('interestRate').value = rate;
    document.getElementById('interestRateSlider').value = rate;
    document.getElementById('tenure').value = tenure;
    document.getElementById('tenureSlider').value = tenure;
    calculateEMI();
}
function updateSlider(id) {
    document.getElementById(id+'Slider').value = document.getElementById(id).value;
    calculateEMI();
}
function updateInput(id) {
    document.getElementById(id).value = document.getElementById(id+'Slider').value;
    calculateEMI();
}
function calculateEMI() {
    const P = parseFloat(document.getElementById('loanAmount').value);
    const annualRate = parseFloat(document.getElementById('interestRate').value);
    const years = parseInt(document.getElementById('tenure').value);
    const N = years * 12;
    const r = annualRate / 12 / 100;
    const emi = P * r * Math.pow(1 + r, N) / (Math.pow(1 + r, N) - 1);
    const totalPayment = emi * N;
    const totalInterest = totalPayment - P;
    document.getElementById('emiResult').textContent = '₹' + emi.toLocaleString(undefined, {maximumFractionDigits:2});
    document.getElementById('interestResult').textContent = '₹' + totalInterest.toLocaleString(undefined, {maximumFractionDigits:2});
    document.getElementById('totalResult').textContent = '₹' + totalPayment.toLocaleString(undefined, {maximumFractionDigits:2});
    drawPieChart(P, totalInterest);
    renderSchedule(P, r, N, emi);
}
function drawPieChart(principal, interest) {
    const canvas = document.getElementById('pieChart');
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const total = principal + interest;
    const principalAngle = (principal / total) * 2 * Math.PI;
    // Principal - blue
    ctx.beginPath();
    ctx.moveTo(110,110);
    ctx.arc(110,110,100,0,principalAngle);
    ctx.closePath();
    ctx.fillStyle = '#007bff';
    ctx.fill();
    // Interest - orange
    ctx.beginPath();
    ctx.moveTo(110,110);
    ctx.arc(110,110,100,principalAngle,2*Math.PI);
    ctx.closePath();
    ctx.fillStyle = '#ff9800';
    ctx.fill();
    // Legend
    ctx.font = '16px Roboto';
    ctx.fillStyle = '#007bff';
    ctx.fillRect(20,200,20,20);
    ctx.fillStyle = '#2d3e50';
    ctx.fillText('Principal', 45, 215);
    ctx.fillStyle = '#ff9800';
    ctx.fillRect(120,200,20,20);
    ctx.fillStyle = '#2d3e50';
    ctx.fillText('Interest', 145, 215);
}
function renderSchedule(P, r, N, emi) {
    let balance = P;
    let schedule = `<table><tr><th>Month</th><th>Principal</th><th>Interest</th><th>EMI</th><th>Balance</th></tr>`;
    for(let i=1; i<=N; i++) {
        const interest = balance * r;
        const principal = emi - interest;
        balance -= principal;
        schedule += `<tr><td>${i}</td><td>₹${principal.toLocaleString(undefined,{maximumFractionDigits:2})}</td><td>₹${interest.toLocaleString(undefined,{maximumFractionDigits:2})}</td><td>₹${emi.toLocaleString(undefined,{maximumFractionDigits:2})}</td><td>₹${Math.max(balance,0).toLocaleString(undefined,{maximumFractionDigits:2})}</td></tr>`;
        if(i>360) break; // Prevent huge tables for long tenures
    }
    schedule += `</table>`;
    document.getElementById('schedule').innerHTML = schedule;
}
window.onload = calculateEMI;
