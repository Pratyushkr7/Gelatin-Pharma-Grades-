// Market data from user specifications
const marketData = {
  marketOverview: {
    totalValue: 2212.55,
    totalVolume: 336.41,
    pharmaceuticalValue: 467,
    pharmaceuticalVolume: 97.72,
    avgPrice: 6.58,
    top3Share: 54.24
  },
  exportData: [
    {"country": "Brazil", "volume": 49.98, "value": 316.89, "pricePerKg": 6.34},
    {"country": "Germany", "volume": 34.51, "value": 288.27, "pricePerKg": 8.35},
    {"country": "China", "volume": 41.71, "value": 244.63, "pricePerKg": 5.87},
    {"country": "France", "volume": 25.03, "value": 186.15, "pricePerKg": 7.44},
    {"country": "Belgium", "volume": 25.19, "value": 132.63, "pricePerKg": 5.27},
    {"country": "USA", "volume": 10.71, "value": 85.11, "pricePerKg": 7.95},
    {"country": "Netherlands", "volume": 24.10, "value": 129.72, "pricePerKg": 5.38},
    {"country": "Turkey", "volume": 19.84, "value": 106.37, "pricePerKg": 5.36},
    {"country": "Italy", "volume": 11.50, "value": 75.53, "pricePerKg": 6.57},
    {"country": "Spain", "volume": 11.39, "value": 51.25, "pricePerKg": 4.50}
  ],
  marketShare: [
    {"company": "Darling Ingredients", "volumeShare": 28.34, "valueShare": 27.88},
    {"company": "GELITA Group", "volumeShare": 15.82, "valueShare": 15.93},
    {"company": "PB Leiner", "volumeShare": 10.08, "valueShare": 10.96},
    {"company": "Others", "volumeShare": 45.75, "valueShare": 45.23}
  ],
  applications: [
    {"segment": "Food & Beverages", "volume": 157.09, "percentage": 34.4},
    {"segment": "Nutraceuticals", "volume": 108.37, "percentage": 23.7},
    {"segment": "Pharmaceuticals", "volume": 97.72, "percentage": 21.4},
    {"segment": "Photography", "volume": 53.06, "percentage": 11.6},
    {"segment": "Others", "volume": 40.82, "percentage": 8.9}
  ],
  supplierCapacity: [
    {"supplier": "Rousselot (Darling)", "capacity": 78.2, "country": "Global"},
    {"supplier": "GELITA Group", "capacity": 71.2, "country": "Germany"},
    {"supplier": "PB Leiner", "capacity": 44.5, "country": "Belgium"},
    {"supplier": "Gelnex (Darling)", "capacity": 41.4, "country": "Brazil"},
    {"supplier": "Gelco Group", "capacity": 16.51, "country": "Colombia"},
    {"supplier": "Halavet Gida", "capacity": 14.85, "country": "Turkey"},
    {"supplier": "Jellice Group", "capacity": 13.35, "country": "Taiwan"},
    {"supplier": "Acquion", "capacity": 12.9, "country": "Brazil"},
    {"supplier": "Italgel", "capacity": 11.04, "country": "Italy"},
    {"supplier": "Nitta Gelatin", "capacity": 9.26, "country": "Japan"}
  ]
};

// Teal color palette
const tealColors = {
  primary: '#008080',
  secondary: '#20B2AA',
  light: '#40E0D0',
  accent: '#66CDAA',
  complementary: '#87CEEB',
  neutral: '#B0E0E6'
};

// Chart colors array
const chartColors = [tealColors.primary, tealColors.secondary, tealColors.light, tealColors.accent, tealColors.complementary, tealColors.neutral, '#48CAE4', '#0096C7', '#023E8A', '#03045E'];

// Chart.js global configuration
Chart.defaults.font.family = "system-ui, -apple-system, sans-serif";
Chart.defaults.font.size = 12;
Chart.defaults.color = '#333333';
Chart.defaults.borderColor = '#e6e6e6';
Chart.defaults.backgroundColor = 'rgba(32, 178, 170, 0.1)';

// Initialize all charts when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  initializeExportChart();
  initializeMarketShareChart();
  initializeSupplierChart();
  addInteractivity();
});

function initializeExportChart() {
  const ctx = document.getElementById('exportChart').getContext('2d');
  
  // Sort countries by volume for better visualization
  const sortedData = [...marketData.exportData].sort((a, b) => b.volume - a.volume);
  
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: sortedData.map(item => item.country),
      datasets: [
        {
          label: 'Volume (K tonnes)',
          data: sortedData.map(item => item.volume),
          backgroundColor: tealColors.primary,
          borderColor: tealColors.primary,
          borderWidth: 0,
          yAxisID: 'y'
        },
        {
          label: 'Value ($M)',
          data: sortedData.map(item => item.value),
          backgroundColor: tealColors.secondary,
          borderColor: tealColors.secondary,
          borderWidth: 0,
          yAxisID: 'y1'
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: {
        mode: 'index',
        intersect: false,
      },
      plugins: {
        legend: {
          position: 'top',
          labels: {
            usePointStyle: true,
            padding: 20,
            color: '#333333',
            font: {
              size: 12,
              weight: '500'
            }
          }
        },
        tooltip: {
          enabled: true,
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          titleColor: '#333333',
          bodyColor: '#333333',
          borderColor: tealColors.primary,
          borderWidth: 2,
          cornerRadius: 8,
          displayColors: true,
          callbacks: {
            label: function(context) {
              const dataIndex = context.dataIndex;
              const countryData = sortedData[dataIndex];
              if (context.dataset.label.includes('Volume')) {
                return `Volume: ${context.parsed.y.toFixed(1)}K tonnes`;
              } else {
                return `Value: $${context.parsed.y.toFixed(1)}M`;
              }
            },
            afterLabel: function(context) {
              const dataIndex = context.dataIndex;
              const countryData = sortedData[dataIndex];
              return `Price: $${countryData.pricePerKg.toFixed(2)}/kg`;
            }
          }
        }
      },
      scales: {
        x: {
          grid: {
            display: false
          },
          ticks: {
            color: '#666666',
            font: {
              size: 11
            }
          }
        },
        y: {
          type: 'linear',
          display: true,
          position: 'left',
          title: {
            display: true,
            text: 'Volume (K tonnes)',
            color: '#666666',
            font: {
              size: 12,
              weight: '500'
            }
          },
          grid: {
            color: 'rgba(32, 178, 170, 0.1)'
          },
          ticks: {
            color: '#666666'
          }
        },
        y1: {
          type: 'linear',
          display: true,
          position: 'right',
          title: {
            display: true,
            text: 'Value ($M)',
            color: '#666666',
            font: {
              size: 12,
              weight: '500'
            }
          },
          grid: {
            drawOnChartArea: false
          },
          ticks: {
            color: '#666666'
          }
        }
      }
    }
  });
}

function initializeMarketShareChart() {
  const ctx = document.getElementById('marketShareChart').getContext('2d');
  
  new Chart(ctx, {
    type: 'pie',
    data: {
      labels: marketData.marketShare.map(item => item.company),
      datasets: [{
        data: marketData.marketShare.map(item => item.volumeShare),
        backgroundColor: [
          tealColors.primary,
          tealColors.secondary,
          tealColors.light,
          tealColors.accent
        ],
        borderColor: '#ffffff',
        borderWidth: 3,
        hoverBorderWidth: 4,
        hoverOffset: 8
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: {
        intersect: false
      },
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            usePointStyle: true,
            padding: 15,
            color: '#333333',
            font: {
              size: 12,
              weight: '500'
            },
            generateLabels: function(chart) {
              const data = chart.data;
              if (data.labels.length && data.datasets.length) {
                return data.labels.map((label, i) => {
                  const dataset = data.datasets[0];
                  const value = dataset.data[i];
                  return {
                    text: `${label}: ${value.toFixed(1)}%`,
                    fillStyle: dataset.backgroundColor[i],
                    strokeStyle: dataset.borderColor,
                    lineWidth: dataset.borderWidth,
                    hidden: false,
                    index: i
                  };
                });
              }
              return [];
            }
          }
        },
        tooltip: {
          enabled: true,
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          titleColor: '#333333',
          bodyColor: '#333333',
          borderColor: tealColors.primary,
          borderWidth: 2,
          cornerRadius: 8,
          displayColors: true,
          callbacks: {
            label: function(context) {
              const label = context.label;
              const value = context.parsed;
              const valueShare = marketData.marketShare[context.dataIndex].valueShare;
              return [
                `Volume Share: ${value.toFixed(1)}%`,
                `Value Share: ${valueShare.toFixed(1)}%`
              ];
            }
          }
        }
      }
    }
  });
}

function initializeSupplierChart() {
  const ctx = document.getElementById('supplierChart').getContext('2d');
  
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: marketData.supplierCapacity.map(item => item.supplier),
      datasets: [{
        label: 'Capacity (K tonnes)',
        data: marketData.supplierCapacity.map(item => item.capacity),
        backgroundColor: marketData.supplierCapacity.map((_, index) => 
          index < 3 ? tealColors.primary : 
          index < 6 ? tealColors.secondary : tealColors.light
        ),
        borderColor: '#ffffff',
        borderWidth: 0,
        borderRadius: 4
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      indexAxis: 'y',
      interaction: {
        intersect: false
      },
      plugins: {
        legend: {
          display: false
        },
        tooltip: {
          enabled: true,
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          titleColor: '#333333',
          bodyColor: '#333333',
          borderColor: tealColors.primary,
          borderWidth: 2,
          cornerRadius: 8,
          displayColors: false,
          callbacks: {
            title: function(context) {
              return context[0].label;
            },
            label: function(context) {
              const dataIndex = context.dataIndex;
              const supplier = marketData.supplierCapacity[dataIndex];
              return [
                `Capacity: ${context.parsed.x.toFixed(1)}K tonnes`,
                `Location: ${supplier.country}`
              ];
            }
          }
        }
      },
      scales: {
        x: {
          beginAtZero: true,
          grid: {
            color: 'rgba(32, 178, 170, 0.1)'
          },
          ticks: {
            color: '#666666'
          },
          title: {
            display: true,
            text: 'Capacity (K tonnes)',
            color: '#666666',
            font: {
              size: 12,
              weight: '500'
            }
          }
        },
        y: {
          grid: {
            display: false
          },
          ticks: {
            color: '#666666',
            font: {
              size: 10
            }
          }
        }
      }
    }
  });
}

function addInteractivity() {
  // Add hover effects and tooltips to metric cards
  const metricCards = document.querySelectorAll('.metric-card');
  metricCards.forEach(card => {
    // Create tooltip element
    const tooltip = document.createElement('div');
    tooltip.className = 'metric-tooltip';
    tooltip.style.display = 'none';
    tooltip.style.position = 'absolute';
    tooltip.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
    tooltip.style.border = '2px solid #008080';
    tooltip.style.borderRadius = '8px';
    tooltip.style.padding = '12px';
    tooltip.style.fontSize = '14px';
    tooltip.style.color = '#333333';
    tooltip.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.1)';
    tooltip.style.zIndex = '1000';
    tooltip.style.pointerEvents = 'none';
    document.body.appendChild(tooltip);

    // Set tooltip content based on card type
    const metricValue = card.querySelector('.metric-value').textContent;
    const metricLabel = card.querySelector('.metric-label').textContent;
    
    let tooltipContent = '';
    if (metricValue === '$2.21B') {
      tooltipContent = 'Global gelatin market value for 2024<br>Total industry revenue';
    } else if (metricValue === '$467M') {
      tooltipContent = 'Pharmaceutical segment opportunity<br>High-value application focus';
    } else if (metricValue === '54.2%') {
      tooltipContent = 'Market concentration ratio<br>Darling + GELITA + PB Leiner';
    } else if (metricValue === '$6.58') {
      tooltipContent = 'Global average price per kilogram<br>Weighted by volume';
    }
    tooltip.innerHTML = tooltipContent;

    card.addEventListener('mouseenter', function(e) {
      this.style.transform = 'translateY(-6px)';
      this.style.boxShadow = '0 12px 30px rgba(32, 178, 170, 0.2)';
      tooltip.style.display = 'block';
    });
    
    card.addEventListener('mousemove', function(e) {
      tooltip.style.left = (e.pageX + 15) + 'px';
      tooltip.style.top = (e.pageY - 15) + 'px';
    });
    
    card.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0)';
      this.style.boxShadow = '';
      tooltip.style.display = 'none';
    });
  });

  // Add click interactions to application items
  const appItems = document.querySelectorAll('.app-item');
  appItems.forEach(item => {
    item.addEventListener('click', function() {
      // Add temporary highlight effect
      const originalBackground = this.style.backgroundColor;
      this.style.backgroundColor = 'rgba(32, 178, 170, 0.1)';
      this.style.borderColor = tealColors.primary;
      
      setTimeout(() => {
        this.style.backgroundColor = originalBackground;
        this.style.borderColor = '';
      }, 500);
    });
  });

  // Add click interactions to insight items
  const insightItems = document.querySelectorAll('.insight-item');
  insightItems.forEach(item => {
    item.addEventListener('click', function() {
      // Add temporary highlight effect
      this.style.backgroundColor = 'rgba(32, 178, 170, 0.15)';
      this.style.borderColor = tealColors.primary;
      
      setTimeout(() => {
        this.style.backgroundColor = '';
        this.style.borderColor = '';
      }, 400);
    });
  });

  // Add keyboard navigation support
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Tab') {
      // Enhance focus visibility for better accessibility
      setTimeout(() => {
        const focusedElement = document.activeElement;
        if (focusedElement.classList.contains('metric-card') || 
            focusedElement.classList.contains('app-item') || 
            focusedElement.classList.contains('insight-item')) {
          focusedElement.style.outline = `3px solid ${tealColors.light}`;
          focusedElement.style.outlineOffset = '2px';
        }
      }, 10);
    }
  });

  // Remove custom focus styling on blur
  document.addEventListener('focusout', function(e) {
    if (e.target.classList.contains('metric-card') || 
        e.target.classList.contains('app-item') || 
        e.target.classList.contains('insight-item')) {
      e.target.style.outline = '';
      e.target.style.outlineOffset = '';
    }
  });
}

// Export functionality for sourcing teams
function exportData() {
  const data = {
    marketOverview: marketData.marketOverview,
    exportAnalysis: marketData.exportData,
    marketConcentration: marketData.marketShare,
    supplierCapacity: marketData.supplierCapacity,
    applications: marketData.applications,
    keyInsights: [
      "Top 3 suppliers control 54.2% of market - concentrated industry",
      "Brazil leads exports (49.98k tonnes) with competitive pricing ($6.34/kg)",
      "China offers lowest cost base ($5.87/kg) with high volume (41.71k tonnes)", 
      "Germany commands premium pricing ($8.35/kg) for quality products",
      "Pharmaceutical segment represents 21.4% of total market ($467M opportunity)",
      "Market fragmentation beyond top 3 creates supplier diversity options"
    ],
    exportedAt: new Date().toISOString()
  };

  const dataStr = JSON.stringify(data, null, 2);
  const dataBlob = new Blob([dataStr], {type: 'application/json'});
  const url = URL.createObjectURL(dataBlob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'gelatin-market-analysis.json';
  link.click();
  URL.revokeObjectURL(url);
}

// Add export button functionality if needed
if (document.getElementById('exportBtn')) {
  document.getElementById('exportBtn').addEventListener('click', exportData);
}