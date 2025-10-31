const ctx = document.getElementById('myChart');
if (ctx) {
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Accuracy', 'Brevity', 'Clarity'],
      datasets: [{
        label: 'Importance in Technical Writing',
        data: [95, 85, 90],
        borderWidth: 1
      }]
    },
    options: {
      scales: {
        y: { beginAtZero: true, max: 100 }
      },
      plugins: {
        legend: { display: false }
      }
    }
  });
}
