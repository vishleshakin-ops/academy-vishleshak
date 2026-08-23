// Advanced Interactive Savings Calculator
function initSavingsCalculator() {
    const dailySaveInput = document.getElementById('dailySave');
    const daysInput = document.getElementById('daysInput');
    const interestRateInput = document.getElementById('interestRate');

    const totalSavedDisplay = document.getElementById('totalSaved');
    const interestEarnedDisplay = document.getElementById('interestEarned');
    const finalAmountDisplay = document.getElementById('finalAmount');
    const timeframeDisplay = document.getElementById('timeframeText');

    function calculateSavings() {
        const dailySave = parseFloat(dailySaveInput.value) || 100;
        const days = parseFloat(daysInput.value) || 1825; // 5 years default
        const annualRate = parseFloat(interestRateInput.value) || 12;

        const dailyRate = annualRate / 100 / 365;

        // Compound interest formula for regular deposits
        let total = 0;
        for (let day = 1; day <= days; day++) {
            total += dailySave;
            total = total * (1 + dailyRate);
        }

        const totalSaved = dailySave * days;
        const interestEarned = total - totalSaved;

        // Calculate years and months
        const years = Math.floor(days / 365);
        const months = Math.floor((days % 365) / 30);

        // Update displays with formatting
        totalSavedDisplay.textContent = 'Rs.' + Math.floor(totalSaved).toLocaleString('en-IN');
        interestEarnedDisplay.textContent = 'Rs.' + Math.floor(interestEarned).toLocaleString('en-IN');
        finalAmountDisplay.textContent = 'Rs.' + Math.floor(total).toLocaleString('en-IN');

        // Update timeframe
        let timeText = '';
        if (years > 0) {
            timeText = years + ' year' + (years > 1 ? 's' : '');
            if (months > 0) timeText += ' ' + months + ' month' + (months > 1 ? 's' : '');
        } else {
            timeText = months + ' month' + (months > 1 ? 's' : '') + ' (' + days + ' days)';
        }
        timeframeDisplay.textContent = timeText;

        // Add animation to final amount
        finalAmountDisplay.style.animation = 'none';
        setTimeout(() => {
            finalAmountDisplay.style.animation = 'pulse 0.5s ease-in-out';
        }, 10);
    }

    // Event listeners for real-time updates
    dailySaveInput.addEventListener('input', calculateSavings);
    daysInput.addEventListener('input', calculateSavings);
    interestRateInput.addEventListener('input', calculateSavings);

    // Initial calculation
    calculateSavings();
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSavingsCalculator);
} else {
    initSavingsCalculator();
}
