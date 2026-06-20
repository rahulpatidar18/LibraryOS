/* ===================================================
   LibraryOS — main.js
   Shared utilities: sidebar toggle, toast, modal,
   active nav link, date display
   =================================================== */

// ── Sidebar toggle (mobile) ──────────────────────────
const sidebar        = document.getElementById('sidebar');
const sidebarToggle  = document.getElementById('sidebarToggle');
const sidebarOverlay = document.getElementById('sidebarOverlay');

function openSidebar() {
  sidebar?.classList.add('open');
  sidebarOverlay?.classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeSidebar() {
  sidebar?.classList.remove('open');
  sidebarOverlay?.classList.remove('active');
  document.body.style.overflow = '';
}

sidebarToggle?.addEventListener('click', () => {
  sidebar?.classList.contains('open') ? closeSidebar() : openSidebar();
});
sidebarOverlay?.addEventListener('click', closeSidebar);

// ── Mark active nav link ─────────────────────────────
(function markActiveLink() {
  const links  = document.querySelectorAll('.sidebar-nav .nav-link');
  const current = location.pathname.split('/').pop() || 'index.html';
  links.forEach(link => {
    const href = link.getAttribute('href')?.split('/').pop();
    link.classList.toggle('active', href === current);
  });
})();

// ── Current date badge ───────────────────────────────
const dateBadge = document.getElementById('currentDate');
if (dateBadge) {
  const opts = { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' };
  dateBadge.textContent = new Date().toLocaleDateString('en-IN', opts);
}

// ── Toast notification system ────────────────────────
(function initToasts() {
  const container = document.createElement('div');
  container.className = 'toast-container';
  document.body.appendChild(container);
  window._toastContainer = container;
})();

/**
 * showToast('Book added successfully!', 'success')
 * types: 'success' | 'error' | 'warning'
 */
window.showToast = function(message, type = 'success', duration = 3500) {
  const icons = { success: 'bi-check-circle-fill', error: 'bi-x-circle-fill', warning: 'bi-exclamation-triangle-fill' };
  const colors = { success: '#16A34A', error: '#DC2626', warning: '#E8A835' };

  const toast = document.createElement('div');
  toast.className = `toast-msg${type === 'error' ? ' error-toast' : type === 'warning' ? ' warning-toast' : ''}`;
  toast.innerHTML = `
    <i class="bi ${icons[type]}" style="color:${colors[type]}"></i>
    <span>${message}</span>
    <button class="toast-close" onclick="this.closest('.toast-msg').remove()">
      <i class="bi bi-x"></i>
    </button>
  `;
  window._toastContainer.appendChild(toast);
  setTimeout(() => {
    toast.style.animation = 'slideIn 0.3s ease reverse';
    setTimeout(() => toast.remove(), 280);
  }, duration);
};

// ── Confirmation modal ───────────────────────────────
(function createModal() {
  const modal = document.createElement('div');
  modal.id = 'confirmModal';
  modal.className = 'modal-custom';
  modal.innerHTML = `
    <div class="modal-box">
      <div class="modal-icon" id="modalIcon"><i id="modalIconI" class="bi bi-exclamation-triangle-fill"></i></div>
      <h3 class="modal-title" id="modalTitle">Are you sure?</h3>
      <p class="modal-text"  id="modalText">This action cannot be undone.</p>
      <div class="modal-actions">
        <button class="btn-secondary-custom" id="modalCancel">Cancel</button>
        <button class="btn-primary-custom"   id="modalConfirm">Confirm</button>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  document.getElementById('modalCancel')?.addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
})();

function closeModal() {
  document.getElementById('confirmModal')?.classList.remove('open');
  window._modalCallback = null;
}

/**
 * confirmDialog({
 *   title: 'Delete Book',
 *   text: 'Remove "Clean Code" from the library?',
 *   type: 'danger',          // 'danger' | 'warning'
 *   confirmLabel: 'Delete',
 *   onConfirm: () => { ... }
 * })
 */
window.confirmDialog = function({ title, text, type = 'danger', confirmLabel = 'Confirm', onConfirm }) {
  const modal    = document.getElementById('confirmModal');
  const iconWrap = document.getElementById('modalIcon');
  const iconI    = document.getElementById('modalIconI');
  const btnConf  = document.getElementById('modalConfirm');

  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalText').textContent  = text;
  btnConf.textContent = confirmLabel;

  iconWrap.className = `modal-icon ${type}`;
  iconI.className = type === 'danger'
    ? 'bi bi-trash3-fill'
    : 'bi bi-exclamation-triangle-fill';

  btnConf.style.background = type === 'danger' ? '#DC2626' : '#E8A835';
  btnConf.style.color      = type === 'danger' ? '#fff'    : '#0F1E3C';
  btnConf.style.boxShadow  = type === 'danger'
    ? '0 4px 14px rgba(220,38,38,0.35)'
    : '0 4px 14px rgba(232,168,53,0.35)';

  window._modalCallback = onConfirm;
  modal.classList.add('open');

  document.getElementById('modalConfirm').onclick = function() {
    closeModal();
    if (typeof window._modalCallback === 'function') window._modalCallback();
  };
};

// ── Button loading state ─────────────────────────────
window.setButtonLoading = function(btn, loading = true) {
  if (loading) {
    btn.classList.add('btn-loading');
    btn.disabled = true;
  } else {
    btn.classList.remove('btn-loading');
    btn.disabled = false;
  }
};

// ── Simulate backend call (placeholder) ─────────────
/**
 * Simulates a network/JDBC call with a small delay.
 * Replace the body with your actual Java backend connection.
 * @param {string} method  — backend method name (for logging)
 * @param {*}      payload — args to pass
 * @returns Promise that resolves after ~600–900 ms
 */
window.callBackend = function(method, payload) {
  console.log(`[Backend] Calling: ${method}`, payload);
  return new Promise(resolve => setTimeout(() => resolve({ success: true }), 600 + Math.random() * 300));
};
