document.addEventListener('DOMContentLoaded', function () {
         // sidebar toggle for small screens
         const toggle = document.getElementById('toggleSidebar')
         toggle && toggle.addEventListener('click', () => document.querySelector('.admin-app').classList.toggle('sidebar-open'))

         // simple sample chart
         const ctx = document.getElementById('bookingsChart')
         if (ctx) {
                  new Chart(ctx.getContext('2d'), {
                           type: 'line',
                           data: { labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], datasets: [{ label: 'Bookings', data: [45, 60, 52, 80, 70, 95, 120], borderColor: '#6c5ce7', backgroundColor: 'rgba(108,92,231,0.08)', tension: 0.3 }] },
                           options: { plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, ticks: { stepSize: 20 } } } }
                  })
         }
})
