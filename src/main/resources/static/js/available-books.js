/* ===================================================
   LibraryOS — available-books.js
   Loads and displays only available books
   =================================================== */

let availBooks = [];
let filteredAvail = [];
document.addEventListener('DOMContentLoaded', loadAvailableBooks);

async function loadAvailableBooks() {
  document.getElementById('availLoading').style.display = 'block';
  document.getElementById('availWrap').style.display = 'none';

  try {

    const response = await fetch('/books/available');

    if (!response.ok) {
      throw new Error("Failed to load available books");
    }

    availBooks = await response.json();

    availBooks = availBooks.map(book => ({
      ...book,
      status: "Available",
      bookType: book.bookType || "Book"
    }));

    filteredAvail = [...availBooks];

    renderAvailable();

  } catch (e) {
    console.error(e);
    showToast('Failed to load available books.', 'error');
  } finally {
    document.getElementById('availLoading').style.display = 'none';
    document.getElementById('availWrap').style.display = 'block';
  }
}

function renderAvailable() {
  const tbody = document.getElementById('availTableBody');
  const empty = document.getElementById('availEmpty');
  const total = filteredAvail.length;

  document.getElementById('availCount').textContent = `${total} Book${total !== 1 ? 's' : ''}`;
  document.getElementById('availInfo').textContent  =
    total === 0 ? 'No books match filter' : `${total} book${total !== 1 ? 's' : ''} available`;
  document.getElementById('availFooter').textContent =
    total === 0 ? '' : `All ${total} available books shown`;

  if (total === 0) {
    tbody.innerHTML = '';
    empty.style.display = 'flex';
    return;
  }
  empty.style.display = 'none';

  tbody.innerHTML = filteredAvail.map((book, i) => `
    <tr>
      <td><span style="font-weight:600; color:var(--slate); font-size:12px;">#${book.bookId}</span></td>
      <td>
        <div style="display:flex; align-items:center; gap:10px;">
          <div style="width:34px; height:44px; background:var(--amber); border-radius:3px 1px 1px 3px; display:grid; place-items:center; font-size:16px; color:var(--navy); flex-shrink:0; opacity:${0.6 + (i % 5) * 0.08}; box-shadow:2px 2px 6px rgba(15,30,60,0.15);">
            <i class="bi ${book.bookType === 'E-Book' ? 'bi-tablet' : 'bi-book'}"></i>
          </div>
          <div>
            <div style="font-weight:600; color:var(--ink); font-size:13.5px;">${book.bookName}</div>
          </div>
        </div>
      </td>
      <td style="color:var(--slate); font-size:13px;">${book.author}</td>
      <td>
        <span style="font-size:11.5px; background:rgba(15,30,60,0.06); color:var(--slate); padding:3px 9px; border-radius:20px; font-weight:500;">
          ${book.bookType}
        </span>
      </td>
      <td>
        <span class="status-badge status-available">
          <i class="bi bi-bookmark-check-fill"></i> Available
        </span>
      </td>
      <td>
        <button class="btn-action btn-issue" onclick="issueAvailBook(${book.bookId}, '${escHtml(book.bookName)}')">
          <i class="bi bi-bookmark-dash"></i> Issue
        </button>
      </td>
    </tr>
  `).join('');
}

function filterAvailable() {
  const q    = document.getElementById('availFilter')?.value.toLowerCase().trim();
  const type = document.getElementById('typeFilter')?.value;

  filteredAvail = availBooks.filter(b => {
    const matchQ    = !q    || b.bookName.toLowerCase().includes(q) || b.author.toLowerCase().includes(q) || String(b.bookId).includes(q);
    const matchType = !type || b.bookType === type;
    return matchQ && matchType;
  });
  renderAvailable();
}

async function issueAvailBook(bookId, bookName) {
  try {

    const response = await fetch(`/books/${bookId}/issue`, {
      method: 'PUT'
    });

    if (!response.ok) {
      throw new Error("Issue failed");
    }

    // Reload data from database
    await loadAvailableBooks();

    showToast(`"${bookName}" has been issued.`, 'success');

  } catch (e) {
    console.error(e);
    showToast('Failed to issue book. Please try again.', 'error');
  }
}

function escHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
