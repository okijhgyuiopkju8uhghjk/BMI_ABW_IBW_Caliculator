document.addEventListener('DOMContentLoaded', () => {
    const sexSelect = document.getElementById('sex');
    const weightInput = document.getElementById('weight');
    const heightUnitSelect = document.getElementById('height-unit');
    const heightCmInputContainer = document.getElementById('height-cm-input');
    const heightFtInInputContainer = document.getElementById('height-ft-in-input');
    const heightCmInput = document.getElementById('height-cm');
    const heightFtInput = document.getElementById('height-ft');
    const heightInInput = document.getElementById('height-in');
    const calculateBtn = document.getElementById('calculate-btn');
    const resultsContainer = document.getElementById('results-container');
    const bmiCard = document.getElementById('bmi-card');
    const ibwCard = document.getElementById('ibw-card');
    const abwCard = document.getElementById('abw-card');

    // Initial state for height input visibility
    if (heightUnitSelect.value === 'cm') {
        heightCmInputContainer.style.display = 'block';
        heightFtInInputContainer.style.display = 'none';
    } else {
        heightCmInputContainer.style.display = 'none';
        heightFtInInputContainer.style.display = 'flex'; // Use flex for the two inputs
    }
    heightUnitSelect.addEventListener('change', () => {
        if (heightUnitSelect.value === 'cm') {
            heightCmInputContainer.style.display = 'block';
            heightFtInInputContainer.style.display = 'none';
        } else {
            heightCmInputContainer.style.display = 'none';
            heightFtInInputContainer.style.display = 'flex'; // Use flex for the two inputs
        }
    });

    calculateBtn.addEventListener('click', () => {
        resultsContainer.style.display = 'none';
        bmiCard.innerHTML = '';
        ibwCard.innerHTML = '';
        abwCard.innerHTML = '';

        const sex = sexSelect.value;
        const actualWeight = parseFloat(weightInput.value);
        
        let heightInCm;
        if (heightUnitSelect.value === 'cm') {
            heightInCm = parseFloat(heightCmInput.value);
        } else {
            const feet = parseFloat(heightFtInput.value) || 0;
            const inches = parseFloat(heightInInput.value) || 0;
            heightInCm = (feet * 30.48) + (inches * 2.54);
        }

        if (isNaN(actualWeight) || isNaN(heightInCm) || actualWeight <= 0 || heightInCm <= 0) {
            resultsContainer.style.display = 'block';
            bmiCard.innerHTML = '<h2>Error</h2><p>Please enter valid weight and height.</p>';
            return;
        }

        // IBW Calculation
        const heightInInches = heightInCm / 2.54;
        const inchesOver5Feet = heightInInches - 60;

        let ibw;
        if (sex === 'male') {
            ibw = 50 + (2.3 * inchesOver5Feet);
        } else { // female
            ibw = 45.5 + (2.3 * inchesOver5Feet);
        }

        if (heightInCm < 152) {
            ibw = ibw > 0 ? ibw : actualWeight; // Use actual weight if IBW is negative, but still show note
        }
        
        // AdjBW Calculation
        const adjBw = ibw + 0.4 * (actualWeight - ibw);

        // BMI Calculation
        const heightInM = heightInCm / 100;
        const bmi = actualWeight / (heightInM * heightInM);
        let bmiCategory = '';
        if (bmi < 18.5) {
            bmiCategory = 'Underweight';
        } else if (bmi >= 18.5 && bmi <= 24.9) {
            bmiCategory = 'Normal weight';
        } else if (bmi >= 25 && bmi <= 29.9) {
            bmiCategory = 'Overweight';
        } else if (bmi >= 30 && bmi <= 39.9) {
            bmiCategory = 'Obesity';
        } else {
            bmiCategory = 'Extreme Obesity';
        }

        // Populate cards
        bmiCard.innerHTML = `
            <h2>BMI</h2>
            <p>${bmi.toFixed(2)} kg/m²</p>
            <p><strong>${bmiCategory}</strong></p>
        `;

        ibwCard.innerHTML = `
            <h2>Ideal Body Weight</h2>
            <p>${ibw.toFixed(2)} kg</p>
        `;
        if (heightInCm < 152) {
            ibwCard.innerHTML += '<p><small>Note: Formula is generally used for heights ≥ 152 cm.</small></p>';
        }

        abwCard.innerHTML = `
            <h2>Adjusted Body Weight</h2>
            <p>${adjBw.toFixed(2)} kg</p>
        `;

        resultsContainer.style.display = 'flex';
    });
});