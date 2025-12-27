// =====================================================
// CONFIGURATION — Change the admin password here!
// =====================================================
const ADMIN_PASSWORD = 'shaastra2026';  // ← Change this to your secret password

let data = [];
let editingIndex = -1;
let isAdmin = false;

// Load data from data.json
async function loadData() {
  try {
    const resp = await fetch('data.json', { cache: 'no-store' });
    if (!resp.ok) throw new Error('Failed to load data.json');
    data = await resp.json();
  } catch (e) {
    console.warn('Could not load data.json, using empty array:', e);
    data = [];
  }
  render();
}

// Render the leaderboard table
function render() {
  const tbody = document.getElementById('tbody');
  const sort = document.getElementById('sortSelect')?.value || 'points_desc';
  
  let arr = [...data];
  
  // Sorting
  if (sort === 'points_desc') arr.sort((a, b) => b.points - a.points);
  if (sort === 'points_asc') arr.sort((a, b) => a.points - b.points);
  if (sort === 'name_asc') arr.sort((a, b) => a.name.localeCompare(b.name));

  tbody.innerHTML = '';

  if (arr.length === 0) {
    tbody.innerHTML = '<tr><td colspan="4" class="placeholder">No participants yet. Login as admin to add entries.</td></tr>';
    return;
  }

  arr.forEach((p, sortedIndex) => {
    const originalIndex = data.findIndex(d => d.name === p.name && d.points === p.points);
    const rank = sortedIndex + 1;

    const tr = document.createElement('tr');

    // Rank column
    const rankTd = document.createElement('td');
    const rankSpan = document.createElement('span');
    rankSpan.className = 'rank';
    if (rank === 1) rankSpan.classList.add('rank-1');
    else if (rank === 2) rankSpan.classList.add('rank-2');
    else if (rank === 3) rankSpan.classList.add('rank-3');
    else rankSpan.classList.add('rank-other');
    rankSpan.textContent = rank;
    rankTd.appendChild(rankSpan);

    // Name column
    const nameTd = document.createElement('td');
    nameTd.textContent = p.name;

    // Points column
    const ptsTd = document.createElement('td');
    ptsTd.innerHTML = `<span class="points">${p.points}</span>`;

    // Actions column
    const actionsTd = document.createElement('td');
    actionsTd.className = 'actions-col';

    if (isAdmin) {
      const editBtn = document.createElement('button');
      editBtn.className = 'action-btn edit-btn';
      editBtn.textContent = '✏️ Edit';
      editBtn.onclick = () => openEditor(originalIndex);

      const delBtn = document.createElement('button');
      delBtn.className = 'action-btn delete-btn';
      delBtn.textContent = '🗑️';
      delBtn.onclick = () => deleteEntry(originalIndex);

      actionsTd.appendChild(editBtn);
      actionsTd.appendChild(delBtn);
    } else {
      actionsTd.textContent = '—';
    }

    tr.appendChild(rankTd);
    tr.appendChild(nameTd);
    tr.appendChild(ptsTd);
    tr.appendChild(actionsTd);
    tbody.appendChild(tr);
  });
}

// Open editor for a specific entry
function openEditor(index) {
  if (!isAdmin) {
    alert('Admin access required');
    return;
  }
  editingIndex = index;
  const p = data[index];
  document.getElementById('nameInput').value = p.name;
  document.getElementById('pointsInput').value = p.points;
  showAdminPanel(true);
}

// Delete an entry
function deleteEntry(index) {
  if (!isAdmin) {
    alert('Admin access required');
    return;
  }
  if (!confirm(`Delete "${data[index].name}" from leaderboard?`)) return;
  data.splice(index, 1);
  render();
}

// Show/hide admin panel
function showAdminPanel(show) {
  const panel = document.getElementById('adminPanel');
  if (show) {
    panel.classList.remove('hidden');
  } else {
    panel.classList.add('hidden');
  }
}

// Show/hide login prompt
function showLogin(show) {
  const p = document.getElementById('loginPrompt');
  if (show) {
    p.classList.remove('hidden');
    document.getElementById('adminPasswordInput').focus();
  } else {
    p.classList.add('hidden');
    document.getElementById('adminPasswordInput').value = '';
  }
}

// Download data.json
function downloadJSON() {
  const jsonStr = JSON.stringify(data, null, 2);
  const blob = new Blob([jsonStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'data.json';
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

// Copy JSON to clipboard
async function copyJSON() {
  try {
    const jsonStr = JSON.stringify(data, null, 2);
    await navigator.clipboard.writeText(jsonStr);
    alert('✅ JSON copied to clipboard!\n\nPaste it into data.json and commit to GitHub.');
  } catch (e) {
    alert('❌ Copy failed. Please use Download JSON instead.');
  }
}

// Attach event listeners
function attach() {
  // Sort change
  document.getElementById('sortSelect').addEventListener('change', render);

  // Admin login button
  document.getElementById('adminBtn').addEventListener('click', () => {
    if (isAdmin) {
      showAdminPanel(true);
    } else {
      showLogin(true);
    }
  });

  // Close login modal
  document.getElementById('closeLogin').addEventListener('click', () => showLogin(false));
  document.getElementById('cancelLogin').addEventListener('click', () => showLogin(false));

  // Submit login
  document.getElementById('submitLogin').addEventListener('click', () => {
    const pw = document.getElementById('adminPasswordInput').value;
    if (pw === ADMIN_PASSWORD) {
      isAdmin = true;
      showLogin(false);
      showAdminPanel(true);
      document.getElementById('adminBtn').innerHTML = '🔓 Admin Panel';
      document.getElementById('adminBtn').classList.remove('btn-outline');
      document.getElementById('adminBtn').classList.add('btn-accent');
      render();
    } else {
      alert('❌ Incorrect password');
    }
  });

  // Enter key on password input
  document.getElementById('adminPasswordInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      document.getElementById('submitLogin').click();
    }
  });

  // Close admin panel
  document.getElementById('closeAdmin').addEventListener('click', () => showAdminPanel(false));

  // Entry form submission
  document.getElementById('entryForm').addEventListener('submit', (e) => {
    e.preventDefault();
    if (!isAdmin) {
      alert('Admin access required');
      return;
    }
    const name = document.getElementById('nameInput').value.trim();
    const pts = Number(document.getElementById('pointsInput').value) || 0;
    
    if (!name) {
      alert('Name is required');
      return;
    }

    if (editingIndex >= 0) {
      // Update existing entry
      data[editingIndex] = { name, points: pts };
    } else {
      // Add new entry
      data.push({ name, points: pts });
    }

    editingIndex = -1;
    document.getElementById('nameInput').value = '';
    document.getElementById('pointsInput').value = '';
    render();
  });

  // New entry button
  document.getElementById('newBtn').addEventListener('click', () => {
    document.getElementById('nameInput').value = '';
    document.getElementById('pointsInput').value = '';
    editingIndex = -1;
    document.getElementById('nameInput').focus();
  });

  // Download JSON buttons
  document.getElementById('downloadJsonBtn').addEventListener('click', downloadJSON);
  document.getElementById('downloadBtn').addEventListener('click', downloadJSON);

  // Copy JSON button
  document.getElementById('copyJsonBtn').addEventListener('click', copyJSON);

  // Click backdrop to close modals
  document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
    backdrop.addEventListener('click', () => {
      showLogin(false);
      showAdminPanel(false);
    });
  });
}

// Initialize
window.addEventListener('DOMContentLoaded', () => {
  attach();
  loadData();
});

// Secret admin access: Ctrl+Shift+A
document.addEventListener('keydown', (e) => {
  if (e.ctrlKey && e.shiftKey && e.key === 'A') {
    e.preventDefault();
    if (isAdmin) {
      showAdminPanel(true);
    } else {
      showLogin(true);
    }
  }
});
