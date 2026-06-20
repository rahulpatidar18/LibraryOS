/* ===================================================
   LibraryOS — dashboard.js
   Dashboard statistics from Spring Boot backend
   =================================================== */

document.addEventListener('DOMContentLoaded', () => {
  loadDashboardStats();
});

async function loadDashboardStats() {

  try {

    const totalResponse = await fetch('/books/count');
    const availableResponse = await fetch('/books/available/count');
    const issuedResponse = await fetch('/books/issued/count');

    const totalBooks = await totalResponse.json();
    const availableBooks = await availableResponse.json();
    const issuedBooks = await issuedResponse.json();

    animateCounter(
        document.getElementById('totalBooks'),
        totalBooks
    );

    animateCounter(
        document.getElementById('availableBooks'),
        availableBooks
    );

    animateCounter(
        document.getElementById('issuedBooks'),
        issuedBooks
    );
    updateChart(totalBooks, availableBooks, issuedBooks);
  } catch (e) {
    console.error("Dashboard Error:", e);
  }
}

function animateCounter(element, target) {

  const duration = 1400;
  const start = performance.now();

  function update(now) {

    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);

    const eased = 1 - Math.pow(1 - progress, 3);

    element.textContent = Math.round(eased * target);

    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }

  requestAnimationFrame(update);
}
function updateChart(total, available, issued) {

  const percentage =
      total === 0 ? 0 : Math.round((available / total) * 100);

  document.querySelector('.donut-pct').textContent =
      percentage + '%';

  document.querySelector('.legend-item:first-child .legend-val')
      .textContent = available;

  document.querySelector('.legend-item:last-child .legend-val')
      .textContent = issued;
}