/* ===================================================
   LibraryOS — search-book.js
   Handles ID/title tabs, search, result display
   =================================================== */

// Sample store (mirrors view-books; replace with live backend call)
let activeTab = 'id';
let currentResult = null;

// ── Tab switch ───────────────────────────────────────
function switchTab(tab, btn) {
  activeTab = tab;
  document.querySelectorAll('.search-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');

  document.getElementById('searchById').style.display    = tab === 'id'    ? 'flex' : 'none';
  document.getElementById('searchByTitle').style.display = tab === 'title' ? 'flex' : 'none';

  resetResult();
}

// ── Perform Search ───────────────────────────────────
async function performSearch() {
  let query = '';
  if (activeTab === 'id') {
    query = document.getElementById('searchIdInput')?.value.trim();
    if (!query || isNaN(query) || parseInt(query) <= 0) {
      showToast('Please enter a valid Book ID.', 'error');
      return;
    }
  } else {
    query = document.getElementById('searchTitleInput')?.value.trim();
    if (!query || query.length < 2) {
      showToast('Please enter at least 2 characters to search.', 'error');
      return;
    }
  }

  setState('loading');

  try {
    // ── Backend stubs ─────────────────────────────────
    // For ID search:    await callBackend('searchBookById', parseInt(query));
    // For title search: await callBackend('searchBookByTitle', query);
    let response;

    if (activeTab === 'id') {
      response = await fetch(`/books/${query}`);
    } else {
      response = await fetch(`/books/title/${encodeURIComponent(query)}`);
    }

    if (!response.ok) {
      throw new Error("Book not found");
    }

    const found = await response.json();

    if (found) {
      currentResult = found;
      displayResult(found);
    } else {
      const label = activeTab === 'id' ? `ID #${query}` : `title matching "${query}"`;
      document.getElementById('notFoundText').textContent =
        `No book was found with ${label}. Please check and try again.`;
      setState('notfound');
    }
  } catch (e) {
    showToast('Search failed. Please try again.', 'error');
    setState('default');
  }
}

// ── Display result ───────────────────────────────────
function displayResult(book) {
  document.getElementById('resTitle').textContent      = book.bookName;
  document.getElementById('resAuthor').textContent     = `by ${book.author}`;
  document.getElementById('resId').textContent         = `#${book.bookId}`;
  document.getElementById('resType').textContent =
      book.bookType || "Book";
  const status = book.issued ? "Issued" : "Available";
  document.getElementById('resStatus').textContent = status;
  document.getElementById('resAuthorFull').textContent = book.author;

  const badge = document.getElementById('resBadge');
  badge.className = `status-badge ${status === 'Available' ? 'status-available' : 'status-issued'}`;
  badge.innerHTML = `<i class="bi ${status === 'Available' ? 'bi-bookmark-check-fill' : 'bi-bookmark-dash-fill'}"></i> ${status}`;

  const icon = document.getElementById('resIcon');
  icon.innerHTML = `<i class="bi ${book.bookType === 'E-Book' ? 'bi-tablet' : 'bi-book'}"></i>`;

  // Show/hide Issue vs Return
  const issueBtn  = document.getElementById('resIssueBtn');
  const returnBtn = document.getElementById('resReturnBtn');
  if (status === 'Available') {
    issueBtn.style.display  = 'inline-flex';
    returnBtn.style.display = 'none';
  } else {
    issueBtn.style.display  = 'none';
    returnBtn.style.display = 'inline-flex';
  }

  setState('result');
}

// ── Actions from search result ───────────────────────
async function issueFromSearch() {

  const response = await fetch(`/books/${currentResult.bookId}/issue`, {
    method: 'PUT'
  });

  if (!response.ok) {
    throw new Error("Issue failed");
  }

  currentResult.issued = true;

  displayResult(currentResult);

  showToast(`"${currentResult.bookName}" issued successfully.`, 'success');
}

async function returnFromSearch() {

  const response = await fetch(`/books/${currentResult.bookId}/return`, {
    method: 'PUT'
  });

  if (!response.ok) {
    throw new Error("Return failed");
  }

  currentResult.issued = false;

  displayResult(currentResult);

  showToast(`"${currentResult.bookName}" returned successfully.`, 'success');
}

async function deleteFromSearch() {

  const response = await fetch(`/books/${currentResult.bookId}`, {
    method: 'DELETE'
  });

  if (!response.ok) {
    throw new Error("Delete failed");
  }

  currentResult = null;

  setState('default');

  document.getElementById('searchIdInput').value = '';
  document.getElementById('searchTitleInput').value = '';

  showToast('Book removed from the library.', 'warning');
}

// ── UI state machine ─────────────────────────────────
function setState(state) {
  document.getElementById('defaultState').style.display  = state === 'default'  ? 'block' : 'none';
  document.getElementById('searchLoading').style.display = state === 'loading'  ? 'block' : 'none';
  document.getElementById('searchResult').style.display  = state === 'result'   ? 'block' : 'none';
  document.getElementById('notFoundState').style.display = state === 'notfound' ? 'block' : 'none';
}

function resetResult() {
  setState('default');
  currentResult = null;
}
