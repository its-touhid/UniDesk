/**
 * UniDesk - Campus Life View Module
 * Features:
 * 1. Monthly Allowance Tracker (12,000 BDT = 6,000 BDT Varsity Hall + 6,000 BDT Pocket Money)
 * 2. Interactive Pocket Money Expense Ledger persisted to database.json
 * 3. Complete BAUST Clubs & Societies Directory with category filters & membership toggle
 */

export const CampusLifeView = {
  title: 'Campus Life & Student Ledger',
  breadcrumbs: 'UniDesk / Campus Life',
  selectedClubCategory: 'All',

  async render() {
    let db = {};
    if (window.electronAPI) {
      db = await window.electronAPI.storage.readAll();
    }

    const campusLife = db.campusLife || {};
    const allowance = campusLife.allowance || {
      currency: '৳',
      totalMonthly: 12000,
      hallFee: 6000,
      hallPaid: true,
      pocketMoneyBudget: 6000,
      expenses: []
    };
    const clubs = campusLife.clubs || [];

    const expenses = allowance.expenses || [];
    const totalSpent = expenses.reduce((s, e) => s + (Number(e.amount) || 0), 0);
    const pocketRemaining = allowance.pocketMoneyBudget - totalSpent;
    const spentPct = Math.min(100, Math.round((totalSpent / allowance.pocketMoneyBudget) * 100));
    const isOverBudget = totalSpent > allowance.pocketMoneyBudget;

    const categories = ['All', 'Joined', 'Technical & Engineering', 'Business & Career', 'Language, Debate & Culture'];

    return `
      <div class="campus-life-wrapper">
        <!-- Allowance Breakdown Cards (12,000 BDT) -->
        <div class="grid-3" style="margin-bottom: var(--space-6);">
          <div class="stat-card">
            <div class="stat-header">
              <span class="stat-title">Monthly Allowance</span>
              <span class="badge badge-accent">Fixed Income</span>
            </div>
            <div class="stat-value">৳${allowance.totalMonthly.toLocaleString()}</div>
            <div class="stat-caption">6,000 Hall + 6,000 Pocket Money</div>
          </div>

          <div class="stat-card">
            <div class="stat-header">
              <span class="stat-title">Varsity Hall Fee</span>
              <button id="toggle-hall-paid-btn" class="btn btn-sm ${allowance.hallPaid ? 'btn-success' : 'btn-secondary'}">
                ${allowance.hallPaid ? 'Paid ✓' : 'Mark Paid'}
              </button>
            </div>
            <div class="stat-value">৳${allowance.hallFee.toLocaleString()}</div>
            <div class="stat-caption">${allowance.hallPaid ? 'Cleared for current month' : 'Pending hall payment'}</div>
          </div>

          <div class="stat-card">
            <div class="stat-header">
              <span class="stat-title">Pocket Money Left</span>
              <span class="badge ${isOverBudget ? 'badge-danger' : 'badge-success'}">${spentPct}% Used</span>
            </div>
            <div class="stat-value" style="color: ${isOverBudget ? 'var(--danger)' : 'var(--success)'};">
              ৳${pocketRemaining.toLocaleString()}
            </div>
            <div class="progress-track" style="margin-top: 6px;">
              <div class="progress-fill ${isOverBudget ? 'over-budget' : ''}" style="width: ${spentPct}%;"></div>
            </div>
            <div class="stat-caption" style="margin-top: 4px;">
              Spent ৳${totalSpent.toLocaleString()} of ৳${allowance.pocketMoneyBudget.toLocaleString()}
            </div>
          </div>
        </div>

        <!-- Pocket Money Expense Tracker + Add Form -->
        <div class="grid-2" style="margin-bottom: var(--space-6);">
          <div class="card">
            <div class="card-header">
              <div>
                <h2 class="card-title">Log Pocket Money Expense</h2>
                <p class="card-subtitle">Track daily spending out of your ৳6,000 pocket allowance</p>
              </div>
            </div>

            <form id="add-expense-form" style="display: flex; flex-direction: column; gap: var(--space-3);">
              <div class="form-group">
                <label class="input-label" for="exp-title">Description</label>
                <input id="exp-title" type="text" class="input-field" placeholder="e.g., Lunch at BAUST Cafeteria, Auto Fare" required>
              </div>

              <div class="grid-2" style="gap: var(--space-3);">
                <div class="form-group">
                  <label class="input-label" for="exp-category">Category</label>
                  <select id="exp-category" class="input-field">
                    <option value="Food & Dining">Food & Dining</option>
                    <option value="Transport">Transport</option>
                    <option value="Academic Supplies">Academic Supplies</option>
                    <option value="Snacks & Hangout">Snacks & Hangout</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div class="form-group">
                  <label class="input-label" for="exp-amount">Amount (BDT ৳)</label>
                  <input id="exp-amount" type="number" min="1" step="1" class="input-field" placeholder="150" required>
                </div>
              </div>

              <button type="submit" class="btn btn-primary btn-sm" style="align-self: flex-start;">
                + Add Expense
              </button>
            </form>
          </div>

          <div class="card">
            <div class="card-header">
              <div>
                <h2 class="card-title">Recent Pocket Money Expenses</h2>
                <p class="card-subtitle">${expenses.length} recorded entries in database.json</p>
              </div>
              <span class="badge badge-info">Total: ৳${totalSpent.toLocaleString()}</span>
            </div>

            <div style="display: flex; flex-direction: column; gap: 8px; max-height: 220px; overflow-y: auto;">
              ${expenses.length === 0 ? `
                <div class="sessional-note" style="text-align: center;">
                  No expenses logged yet this month. Full ৳6,000 available!
                </div>
              ` : expenses.slice().reverse().map(exp => `
                <div class="expense-row">
                  <div>
                    <div style="font-weight: var(--font-weight-semibold); color: var(--text-primary);">${exp.title}</div>
                    <div style="color: var(--text-muted); font-size: 0.7rem;">${exp.category} • ${exp.date}</div>
                  </div>
                  <div style="display: flex; align-items: center; gap: 10px;">
                    <strong style="font-family: var(--font-mono); color: var(--warning);">-৳${Number(exp.amount).toLocaleString()}</strong>
                    <button class="btn btn-danger-ghost delete-exp-btn" data-exp-id="${exp.id}" title="Remove expense">✕</button>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>

        <!-- BAUST Clubs & Societies Directory -->
        <div class="card">
          <div class="card-header">
            <div>
              <h2 class="card-title">BAUST Clubs & Student Organizations</h2>
              <p class="card-subtitle">Explore university clubs and manage your memberships (${clubs.filter(c => c.joined).length} Joined)</p>
            </div>
          </div>

          <!-- Category Filter Bar -->
          <div class="tabs-bar" style="flex-wrap: wrap;">
            ${categories.map(cat => `
              <button class="tab-btn club-filter-btn ${this.selectedClubCategory === cat ? 'active' : ''}" data-category="${cat}">
                ${cat}
              </button>
            `).join('')}
          </div>

          <div id="clubs-grid-container">
            ${this._renderClubsByCategory(clubs)}
          </div>
        </div>
      </div>
    `;
  },

  _renderClubsByCategory(clubs) {
    const filtered = clubs.filter(c => {
      if (this.selectedClubCategory === 'All') return true;
      if (this.selectedClubCategory === 'Joined') return c.joined;
      return c.category === this.selectedClubCategory;
    });

    if (filtered.length === 0) {
      return `<div class="sessional-note" style="text-align: center;">No clubs match the selected filter.</div>`;
    }

    const categoryOrder = [
      'Technical & Engineering',
      'Business & Career',
      'Language, Debate & Culture'
    ];

    const groupsToShow = categoryOrder.filter(cat => filtered.some(c => c.category === cat));

    return groupsToShow.map(catName => {
      const catClubs = filtered.filter(c => c.category === catName);
      return `
        <div style="margin-bottom: var(--space-5);">
          <div style="font-size: var(--text-xs); font-weight: var(--font-weight-bold); color: var(--accent); text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: var(--space-3);">
            ${catName}
          </div>
          <div class="grid-2">
            ${catClubs.map(club => `
              <div class="club-card ${club.joined ? 'is-joined' : ''}">
                <div>
                  <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; margin-bottom: 6px;">
                    <h3 style="font-size: var(--text-sm); font-weight: var(--font-weight-bold); color: var(--text-primary);">
                      ${club.name}
                      ${club.shortName ? `<span style="font-weight: 400; color: var(--text-muted); font-size: var(--text-xs);"> (${club.shortName})</span>` : ''}
                    </h3>
                    <span class="badge ${club.joined ? 'badge-success' : 'badge-info'}" style="font-size: 0.65rem;">
                      ${club.joined ? 'Member' : 'Open'}
                    </span>
                  </div>
                  <p style="font-size: var(--text-xs); color: var(--text-secondary); line-height: 1.55;">
                    ${club.description}
                  </p>
                </div>

                <div style="display: flex; justify-content: flex-end;">
                  <button class="btn btn-sm ${club.joined ? 'btn-success' : 'btn-secondary'} toggle-club-btn" data-club-id="${club.id}">
                    ${club.joined ? 'Joined ✓' : '+ Join Club'}
                  </button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }).join('');
  },

  async _refreshView() {
    const container = document.getElementById('view-container');
    if (container) {
      container.innerHTML = await this.render();
      this.afterRender();
    }
  },

  afterRender() {
    // 1. Toggle Hall Paid status
    const hallBtn = document.getElementById('toggle-hall-paid-btn');
    if (hallBtn) {
      hallBtn.addEventListener('click', async () => {
        if (!window.electronAPI) return;
        const campusLife = await window.electronAPI.storage.get('campusLife');
        campusLife.allowance.hallPaid = !campusLife.allowance.hallPaid;
        await window.electronAPI.storage.set('campusLife', campusLife);
        await this._refreshView();
      });
    }

    // 2. Add Pocket Money Expense
    const expForm = document.getElementById('add-expense-form');
    if (expForm) {
      expForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!window.electronAPI) return;

        const title = document.getElementById('exp-title').value.trim();
        const category = document.getElementById('exp-category').value;
        const amount = Number(document.getElementById('exp-amount').value);

        if (!title || Number.isNaN(amount) || amount <= 0) return;

        const campusLife = await window.electronAPI.storage.get('campusLife');
        campusLife.allowance.expenses.push({
          id: `exp-${Date.now()}`,
          title,
          category,
          amount,
          date: new Date().toISOString().split('T')[0]
        });

        await window.electronAPI.storage.set('campusLife', campusLife);
        await this._refreshView();
      });
    }

    // 3. Delete Expense
    document.querySelectorAll('.delete-exp-btn').forEach(btn => {
      btn.addEventListener('click', async () => {
        if (!window.electronAPI) return;
        const expId = btn.getAttribute('data-exp-id');
        const campusLife = await window.electronAPI.storage.get('campusLife');
        campusLife.allowance.expenses = campusLife.allowance.expenses.filter(e => e.id !== expId);
        await window.electronAPI.storage.set('campusLife', campusLife);
        await this._refreshView();
      });
    });

    // 4. Club Category Filters
    document.querySelectorAll('.club-filter-btn').forEach(btn => {
      btn.addEventListener('click', async () => {
        this.selectedClubCategory = btn.getAttribute('data-category');
        await this._refreshView();
      });
    });

    // 5. Join / Leave Club Toggle
    document.querySelectorAll('.toggle-club-btn').forEach(btn => {
      btn.addEventListener('click', async () => {
        if (!window.electronAPI) return;
        const clubId = btn.getAttribute('data-club-id');
        const campusLife = await window.electronAPI.storage.get('campusLife');
        const club = campusLife.clubs.find(c => c.id === clubId);
        if (club) {
          club.joined = !club.joined;
          await window.electronAPI.storage.set('campusLife', campusLife);
          await this._refreshView();
        }
      });
    });
  }
};
