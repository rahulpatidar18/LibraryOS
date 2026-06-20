/* ===================================================
   LibraryOS — add-book.js
   Form validation, live preview, backend stub call
   =================================================== */

// ── Live Preview ─────────────────────────────────────
const previewCard = document.getElementById('previewCard');
const fields      = ['bookId', 'bookName', 'authorName'];

fields.forEach(id => {
  document.getElementById(id)?.addEventListener('input', updatePreview);
});
document.querySelectorAll('input[name="bookType"]').forEach(r => r.addEventListener('change', updatePreview));

function updatePreview() {
  const id     = document.getElementById('bookId')?.value.trim();
  const name   = document.getElementById('bookName')?.value.trim();
  const author = document.getElementById('authorName')?.value.trim();
  const type   = document.querySelector('input[name="bookType"]:checked')?.value || 'Printed Book';

  const hasContent = id || name || author;
  previewCard.style.opacity = hasContent ? '1' : '0.4';

  document.getElementById('previewTitle').textContent  = name   || 'Book Title';
  document.getElementById('previewAuthor').textContent = author || 'Author Name';
  document.getElementById('previewId').textContent     = id     ? `ID: ${id}` : 'ID: —';
  document.getElementById('previewType').textContent   = type;
  document.getElementById('previewTypeIcon').className = type === 'E-Book' ? 'bi bi-tablet' : 'bi bi-book';
}

// ── Validation helpers ───────────────────────────────
function showMsg(id, msg, type) {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = msg;
  el.className = `validation-msg ${type}`;
}
function clearMsg(id) { showMsg(id, '', ''); }

function validateField(inputEl, msgId, check, errMsg) {
  const val = inputEl?.value.trim();
  if (!check(val)) {
    inputEl?.classList.add('is-invalid');
    inputEl?.classList.remove('is-valid');
    showMsg(msgId, errMsg, 'error');
    return false;
  }
  inputEl?.classList.remove('is-invalid');
  inputEl?.classList.add('is-valid');
  showMsg(msgId, '✓ Looks good', 'success');
  return true;
}

// Inline validation on blur
document.getElementById('bookId')?.addEventListener('blur', function() {
  validateField(this, 'bookIdMsg', v => v && parseInt(v) > 0, 'Book ID must be a positive number.');
});
document.getElementById('bookName')?.addEventListener('blur', function() {
  validateField(this, 'bookNameMsg', v => v && v.length >= 2, 'Book name must be at least 2 characters.');
});
document.getElementById('authorName')?.addEventListener('blur', function() {
  validateField(this, 'authorNameMsg', v => v && v.length >= 2, 'Author name must be at least 2 characters.');
});

// ── Add Book handler ─────────────────────────────────
async function handleAddBook() {
  const bookIdEl    = document.getElementById('bookId');
  const bookNameEl  = document.getElementById('bookName');
  const authorEl    = document.getElementById('authorName');
  const bookTypeEl  = document.querySelector('input[name="bookType"]:checked');
  const btn         = document.getElementById('addBookBtn');

  // Validate all fields
  const v1 = validateField(bookIdEl,   'bookIdMsg',   v => v && parseInt(v) > 0,  'Book ID must be a positive number.');
  const v2 = validateField(bookNameEl, 'bookNameMsg', v => v && v.length >= 2,    'Book name must be at least 2 characters.');
  const v3 = validateField(authorEl,   'authorNameMsg', v => v && v.length >= 2,  'Author name must be at least 2 characters.');

  if (!v1 || !v2 || !v3) {
    showToast('Please fix the errors before submitting.', 'error');
    return;
  }

  const book = {
    bookId:   parseInt(bookIdEl.value.trim()),
    bookName: bookNameEl.value.trim(),
    author:   authorEl.value.trim(),
    bookType: bookTypeEl?.value || 'Printed Book',
    status:   'Available'
  };

  // Set loading state
  setButtonLoading(btn, true);

  try {
    // ── Backend stub ──────────────────────────────────────
    // Replace this call with your actual Java/JDBC backend integration.
    // Your existing method: addBook(Book book)
    const url =
        book.bookType === "E-Book"
            ? "/ebooks"
            : "/printedbooks";

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        bookId: book.bookId,
        bookName: book.bookName,
        author: book.author,
        issued: false
      })
    });

    if (!response.ok) {
      throw new Error("Failed to add book");
    }
    // ─────────────────────────────────────────────────────

    showToast(`"${book.bookName}" added to the library!`, 'success');

    // Show success banner
    const banner = document.getElementById('formSuccessBanner');
    const bannerText = document.getElementById('formSuccessText');
    if (banner && bannerText) {
      bannerText.textContent = `"${book.bookName}" (ID: ${book.bookId}) has been added successfully.`;
      banner.style.display = 'flex';
      setTimeout(() => { banner.style.display = 'none'; }, 5000);
    }

    // Reset after success
    setTimeout(resetForm, 300);

  } catch (err) {
    showToast('Failed to add book. Please try again.', 'error');
    console.error('[addBook] Error:', err);
  } finally {
    setButtonLoading(btn, false);
  }
}

// ── Reset form ───────────────────────────────────────
function resetForm() {
  const ids = ['bookId', 'bookName', 'authorName'];
  ids.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.value = '';
      el.classList.remove('is-invalid', 'is-valid');
    }
    clearMsg(id + 'Msg');
  });

  const printed = document.getElementById('typePrinted');
  if (printed) printed.checked = true;

  previewCard.style.opacity = '0.4';
  document.getElementById('previewTitle').textContent  = 'Book Title';
  document.getElementById('previewAuthor').textContent = 'Author Name';
  document.getElementById('previewId').textContent     = 'ID: —';
  document.getElementById('previewType').textContent   = 'Printed Book';
}
