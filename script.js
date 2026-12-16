
/* =========================================
   1. MOBILE NAVIGATION
========================================= */

const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

toggle?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});

nav?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle?.setAttribute('aria-expanded', 'false');
  });
});


/* =========================================
   2. CHART.JS CONFIGURATION
========================================= */

if (typeof Chart !== 'undefined') {

  Chart.defaults.font.family = "'DM Sans', sans-serif";
  Chart.defaults.color = '#68756e';


  /* =======================================
     CHART 1: ROOM STATUS DISTRIBUTION
  ======================================= */

  const roomCanvas = document.getElementById('roomStatusChart');

  if (roomCanvas) {

    new Chart(roomCanvas, {
      type: 'doughnut',

      data: {
        labels: [
          'Available',
          'Occupied',
          'Maintenance'
        ],

        datasets: [{
          data: [12, 24, 4],

          backgroundColor: [
            '#91b58b',
            '#315e4a',
            '#d9b878'
          ],

          borderWidth: 3,
          borderColor: '#ffffff',
          hoverOffset: 8
        }]
      },

      options: {
        responsive: true,
        maintainAspectRatio: false,

        plugins: {
          legend: {
            position: 'bottom',

            labels: {
              usePointStyle: true,
              padding: 18
            }
          },

          tooltip: {
            enabled: true
          }
        },

        cutout: '65%'
      }
    });

  }


  /* =======================================
     CHART 2: ROOM STATUS BY FLOOR
  ======================================= */

  const occupancyCanvas =
    document.getElementById('occupancyChart');

  if (occupancyCanvas) {

    new Chart(occupancyCanvas, {
      type: 'bar',

      data: {
        labels: [
          'Floor 1',
          'Floor 2',
          'Floor 3',
          'Floor 4'
        ],

        datasets: [

          {
            label: 'Occupied',

            data: [8, 7, 5, 4],

            backgroundColor: '#315e4a',
            borderRadius: 4
          },

          {
            label: 'Available',

            data: [4, 3, 3, 2],

            backgroundColor: '#d8e7a6',
            borderRadius: 4
          },

          {
            label: 'Maintenance',

            data: [1, 1, 1, 1],

            backgroundColor: '#d9b878',
            borderRadius: 4
          }

        ]
      },

      options: {
        responsive: true,
        maintainAspectRatio: false,

        scales: {

          x: {
            stacked: true,

            grid: {
              display: false
            }
          },

          y: {
            stacked: true,
            beginAtZero: true,

            ticks: {
              stepSize: 2
            }
          }

        },

        plugins: {
          legend: {
            position: 'bottom',

            labels: {
              usePointStyle: true,
              padding: 15
            }
          },

          tooltip: {
            enabled: true
          }
        }
      }
    });

  }


  /* =======================================
     CHART 3: RESERVATION STATUS
  ======================================= */

  const reservationCanvas =
    document.getElementById('reservationChart');

  if (reservationCanvas) {

    new Chart(reservationCanvas, {
      type: 'doughnut',

      data: {
        labels: [
          'Confirmed',
          'Pending',
          'Cancelled'
        ],

        datasets: [{
          data: [20, 8, 4],

          backgroundColor: [
            '#315e4a',
            '#d9b878',
            '#c98278'
          ],

          borderWidth: 3,
          borderColor: '#ffffff',
          hoverOffset: 8
        }]
      },

      options: {
        responsive: true,
        maintainAspectRatio: false,

        plugins: {
          legend: {
            position: 'bottom',

            labels: {
              usePointStyle: true,
              padding: 18
            }
          },

          tooltip: {
            enabled: true
          }
        },

        cutout: '65%'
      }
    });

  }


  /* =======================================
     CHART 4: HOUSEKEEPING TASK STATUS
  ======================================= */

  const housekeepingCanvas =
    document.getElementById('housekeepingChart');

  if (housekeepingCanvas) {

    new Chart(housekeepingCanvas, {
      type: 'bar',

      data: {
        labels: [
          'Completed',
          'Pending',
          'In Progress'
        ],

        datasets: [{
          label: 'Number of tasks',

          data: [10, 5, 3],

          backgroundColor: [
            '#315e4a',
            '#d9b878',
            '#91b58b'
          ],

          borderRadius: 5,
          maxBarThickness: 65
        }]
      },

      options: {
        responsive: true,
        maintainAspectRatio: false,

        scales: {

          y: {
            beginAtZero: true,

            ticks: {
              stepSize: 2
            }
          },

          x: {
            grid: {
              display: false
            }
          }

        },

        plugins: {
          legend: {
            display: false
          },

          tooltip: {
            enabled: true
          }
        }
      }
    });

  }

} else {

  console.error(
    'Chart.js could not be loaded. Check your internet connection.'
  );

}
