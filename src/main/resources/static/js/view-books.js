/* ===================================================
   LibraryOS — view-books.js
   Renders the full book table, handles Issue / Return / Delete
   =================================================== */

// ── Sample data (replace with backend call: displayBooks()) ──
let books = [];
let filteredBooks = [];
const PAGE_SIZE = 8;
let currentPage = 1;

// ── Init ─────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  loadBooks();
});

async function loadBooks() {
  document.getElementById('tableLoading').style.display = 'block';
  document.getElementById('tableWrap').style.display = 'none';

  try {

    const response = await fetch('/books');

    if (!response.ok) {
      throw new Error("Failed to load books");
    }

    books = await response.json();

    books = books.map(book => ({
      ...book,
      status: book.issued ? "Issued" : "Available",
      bookType: book.bookType || "Book"
    }));

    filteredBooks = [...books];

    renderTable();

  } catch (e) {
    console.error(e);
    showToast('Failed to load books from the library.', 'error');
  } finally {
    document.getElementById('tableLoading').style.display = 'none';
    document.getElementById('tableWrap').style.display = 'block';
  }
}

// ── Render table ─────────────────────────────────────
function renderTable() {
  const tbody  = document.getElementById('booksTableBody');
  const empty  = document.getElementById('emptyState');
  const footer = document.getElementById('footerInfo');
  const total  = filteredBooks.length;
  const start  = (currentPage - 1) * PAGE_SIZE;
  const page   = filteredBooks.slice(start, start + PAGE_SIZE);

  document.getElementById('tableCount').textContent = `${total} book${total !== 1 ? 's' : ''} in collection`;
  footer.textContent = total === 0
    ? 'No results'
    : `Showing ${start + 1}–${Math.min(start + PAGE_SIZE, total)} of ${total} books`;

  if (total === 0) {
    tbody.innerHTML = '';
    empty.style.display = 'flex';
    renderPagination(0);
    return;
  }
  empty.style.display = 'none';

  tbody.innerHTML = page.map(book => `
    <tr id="row-${book.bookId}">
      <td><span style="font-weight:600; color:var(--slate); font-size:12px;">#${book.bookId}</span></td>
      <td>
        <div style="font-weight:600; color:var(--ink);">${escHtml(book.bookName)}</div>
      </td>
      <td style="color:var(--slate);">${escHtml(book.author)}</td>
      <td>
        <span style="font-size:12px; background:rgba(15,30,60,0.06); color:var(--slate); padding:3px 9px; border-radius:20px; font-weight:500;">
          ${book.bookType === 'E-Book' ? '<i class="bi bi-tablet" style="margin-right:4px;"></i>' : '<i class="bi bi-book" style="margin-right:4px;"></i>'}
          ${escHtml(book.bookType)}
        </span>
      </td>
      <td>
        <span class="status-badge ${book.status === 'Available' ? 'status-available' : 'status-issued'}">
          <i class="bi ${book.status === 'Available' ? 'bi-bookmark-check-fill' : 'bi-bookmark-dash-fill'}"></i>
          ${book.status}
        </span>
      </td>
      <td>
        <div class="action-btns">
          ${book.status === 'Available'
            ? `<button class="btn-action btn-issue"  onclick="issueBook(${book.bookId})"><i class="bi bi-bookmark-dash"></i> Issue</button>`
            : `<button class="btn-action btn-return" onclick="returnBook(${book.bookId})"><i class="bi bi-bookmark-check"></i> Return</button>`
          }
          <button class="btn-action btn-delete" onclick="deleteBook(${book.bookId}, '${escHtml(book.bookName)}')">
            <i class="bi bi-trash3"></i> Delete
          </button>
        </div>
      </td>
    </tr>
  `).join('');

  renderPagination(total);
}

// ── Filter ───────────────────────────────────────────
function filterTable() {
  const q = document.getElementById('tableFilter').value.toLowerCase().trim();
  filteredBooks = q
    ? books.filter(b =>
        b.bookName.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q)   ||
        String(b.bookId).includes(q)         ||
        b.status.toLowerCase().includes(q)
      )
    : [...books];
  currentPage = 1;
  renderTable();
}

// ── Pagination ───────────────────────────────────────
function renderPagination(total) {
  const pages = Math.ceil(total / PAGE_SIZE);
  const wrap  = document.getElementById('paginationWrap');
  if (pages <= 1) { wrap.innerHTML = ''; return; }

  let html = '';
  for (let i = 1; i <= pages; i++) {
    html += `<button class="page-btn${i === currentPage ? ' active' : ''}" onclick="goPage(${i})">${i}</button>`;
  }
  wrap.innerHTML = html;
}

function goPage(n) {
  currentPage = n;
  renderTable();
  document.querySelector('.table-card')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ── Issue Book ───────────────────────────────────────
async function issueBook(bookId) {

  try {

    const response = await fetch(`/books/${bookId}/issue`, {
      method: 'PUT'
    });

    if (!response.ok) {
      throw new Error("Issue failed");
    }

    await loadBooks();

    showToast('Book issued successfully.', 'success');

  } catch (e) {
    console.error(e);
    showToast('Failed to issue book.', 'error');
  }
}

// ── Return Book ──────────────────────────────────────
async function returnBook(bookId) {

  try {

    const response = await fetch(`/books/${bookId}/return`, {
      method: 'PUT'
    });

    if (!response.ok) {
      throw new Error("Return failed");
    }

    await loadBooks();

    showToast('Book returned successfully.', 'success');

  } catch (e) {
    console.error(e);
    showToast('Failed to return book.', 'error');
  }
}

// ── Delete Book ──────────────────────────────────────
async function deleteBook(bookId, bookName) {

  try {

    const response = await fetch(`/books/${bookId}`, {
      method: 'DELETE'
    });

    if (!response.ok) {
      throw new Error("Delete failed");
    }

    await loadBooks();

    showToast(`"${bookName}" has been removed from the library.`, 'warning');

  } catch (e) {
    console.error(e);
    showToast('Failed to delete book.', 'error');
  }
}

// ── Utility ──────────────────────────────────────────
function escHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
