document.addEventListener('DOMContentLoaded', () => {

    // --- Live Simulation Chart Logic (Dark Theme) ---
    const simCanvas = document.getElementById('simulationChart');
    const simCtx = simCanvas.getContext('2d');

    // Chart.js defaults
    Chart.defaults.color = '#94A3B8';
    Chart.defaults.font.family = 'Inter';

    // Model parameters: I = I0 * exp(-alpha * c * L)
    const I0 = 100; // Baseline intensity (100%)
    const alphaL = 0.02; // Attenuation coefficient combined with length path

    // Generate x-values for the curve
    const generateCurveData = () => {
        let labels = [];
        let data = [];
        for (let i = 0; i <= 100; i += 5) {
            labels.push(i);
            data.push(I0 * Math.exp(-alphaL * i));
        }
        return { labels, data };
    };

    const initialCurve = generateCurveData();

    const simChart = new Chart(simCtx, {
        type: 'line',
        data: {
            labels: initialCurve.labels,
            datasets: [
                {
                    label: 'Relative Intensity Curve',
                    data: initialCurve.data,
                    borderColor: 'rgba(0, 180, 216, 0.2)', // Faded full curve
                    borderWidth: 2,
                    borderDash: [5, 5],
                    pointRadius: 0,
                    fill: false,
                    tension: 0.4
                },
                {
                    label: 'Current Attenuation',
                    data: [], // Will be filled dynamically
                    borderColor: '#00B4D8',
                    backgroundColor: 'rgba(0, 180, 216, 0.1)',
                    borderWidth: 3,
                    pointRadius: 0,
                    fill: true,
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: { enabled: false }
            },
            scales: {
                x: {
                    title: { display: true, text: 'Turbidity (NTU)', color: '#94A3B8' },
                    grid: { color: 'rgba(255,255,255,0.05)' }
                },
                y: {
                    title: { display: true, text: 'Relative Intensity (%)', color: '#94A3B8' },
                    grid: { color: 'rgba(255,255,255,0.05)' },
                    min: 0,
                    max: 100
                }
            },
            animation: { duration: 200 } // Fast update
        }
    });

    // Handle slider interaction
    const slider = document.getElementById('turbiditySlider');
    const turbidValText = document.getElementById('turbidityVal');
    const signalLossText = document.getElementById('signalLossVal');

    const updateSimulation = (turbidityValue) => {
        turbidValText.innerText = turbidityValue;

        // Calculate new intensity
        const intensity = I0 * Math.exp(-alphaL * turbidityValue);
        const signalLoss = 100 - intensity;

        signalLossText.innerText = signalLoss.toFixed(1) + '%';

        // Update Chart active Dataset
        let activeData = [];
        for (let i = 0; i <= 100; i += 5) {
            if (i <= turbidityValue) {
                activeData.push(I0 * Math.exp(-alphaL * i));
            } else {
                activeData.push(null);
            }
        }

        simChart.data.datasets[1].data = activeData;

        // Add a dot at current value
        simChart.options.plugins.annotation = {
            annotations: {
                point1: {
                    type: 'point',
                    xValue: turbidityValue,
                    yValue: intensity,
                    backgroundColor: '#fff',
                    borderColor: '#00B4D8',
                    borderWidth: 2,
                    radius: 5
                }
            }
        };
        simChart.update();
    };

    // Initial pass
    updateSimulation(slider.value);

    // Event listener
    slider.addEventListener('input', (e) => {
        updateSimulation(e.target.value);
    });



    // --- Scientific Matplotlib Style Chart (Light Theme) ---
    const sciCanvas = document.getElementById('scientificChart');
    const sciCtx = sciCanvas.getContext('2d');

    // Generating smooth exponential decay
    const sciLabels = [];
    const sciData = [];
    for (let x = 0; x <= 100; x++) {
        sciLabels.push(x);
        sciData.push(100 * Math.exp(-0.02 * x));
    }

    new Chart(sciCtx, {
        type: 'line',
        data: {
            labels: sciLabels,
            datasets: [{
                label: 'I = I₀ exp(-αcL)',
                data: sciData,
                borderColor: '#1f77b4', // Matplotlib default blue
                borderWidth: 1.5,
                pointRadius: 0,
                fill: false,
                tension: 0.1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            layout: {
                padding: 20
            },
            plugins: {
                legend: {
                    position: 'top',
                    align: 'end',
                    labels: { color: '#000', font: { size: 12, family: 'Arial' } }
                }
            },
            scales: {
                x: {
                    title: { display: true, text: 'Turbidity (NTU)', color: '#000', font: { weight: 'bold', size: 14 } },
                    ticks: { color: '#000', maxTicksLimit: 10 },
                    grid: { color: '#e0e0e0', tickLength: 5, drawBorder: true, borderColor: '#000', borderWidth: 1 }
                },
                y: {
                    title: { display: true, text: 'Light Intensity (a.u.)', color: '#000', font: { weight: 'bold', size: 14 } },
                    ticks: { color: '#000', maxTicksLimit: 10 },
                    grid: { color: '#e0e0e0', tickLength: 5, drawBorder: true, borderColor: '#000', borderWidth: 1 },
                    min: 0,
                    max: 100
                }
            }
        }
    });

    // --- Smart Sensor Network Simulation ---
    const sensors = document.querySelectorAll('.sensor-details p');
    if (sensors.length >= 3) {
        setInterval(() => {
            const variance1 = (Math.random() * 0.4 - 0.2).toFixed(1);
            const variance2 = (Math.random() * 4 - 2).toFixed(1);
            const variance3 = (Math.random() * 6 - 3).toFixed(1);

            sensors[0].innerHTML = `Status: <span class="badge-safe">Safe</span> (${(2.4 + parseFloat(variance1)).toFixed(1)} NTU)`;
            sensors[1].innerHTML = `Status: <span class="badge-warning">Warning</span> (${(35.2 + parseFloat(variance2)).toFixed(1)} NTU)`;
            sensors[2].innerHTML = `Status: <span class="badge-danger">High Turbidity</span> (${(86.1 + parseFloat(variance3)).toFixed(1)} NTU)`;
        }, 2500);
    }

});
