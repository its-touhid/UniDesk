/**
 * UniDesk - Dashboard View Module
 * Student overview for MD. TOUHID ISLAM (BAUST CSE) with live database.json persistence.
 */

export const DashboardView = {
  title: 'Student Dashboard',
  breadcrumbs: 'UniDesk / Overview',

  async render() {
    let db = null;
    let dbPath = 'local/database.json';

    if (window.electronAPI) {
      try {
        db = await window.electronAPI.storage.readAll();
        dbPath = await window.electronAPI.storage.getDatabasePath();
      } catch (e) {
        console.error('Failed to read db:', e);
      }
    }

    const settings = db?.settings || {};
    const courses = db?.courses || [];
    const semesters = db?.semesters || [];
    const allowance = db?.campusLife?.allowance || { totalMonthly: 12000, hallFee: 6000, pocketMoneyBudget: 6000, expenses: [] };
    const clubs = db?.campusLife?.clubs || [];
    const joinedClubsCount = clubs.filter(c => c.joined).length;

    const totalCreditsRunning = courses.reduce((sum, c) => sum + (c.credits || 0), 0);
    const totalSpent = (allowance.expenses || []).reduce((sum, e) => sum + (Number(e.amount) || 0), 0);
    const pocketRemaining = (allowance.pocketMoneyBudget || 6000) - totalSpent;

    const completedSemesters = semesters.filter(s => s.status === 'Completed');
    const latestCompleted = completedSemesters[completedSemesters.length - 1];
    const currentCgpa = latestCompleted ? latestCompleted.cgpaAfter.toFixed(2) : '2.84';
    const earnedCredits = completedSemesters.reduce((sum, s) => sum + (s.earnedCredit || 0), 0);

    // Today's routine preview
    const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const todayName = dayNames[new Date().getDay()];
    const schedule = db?.routine?.schedule || [];
    const periods = db?.routine?.periods || [];
    const todaySchedule = schedule.find(d => d.day === todayName);
    const todaySlots = todaySchedule?.slots || [];

    const periodMap = {};
    periods.forEach(p => { if (!p.isBreak) periodMap[p.id] = p; });

    const quickNotes = db?.quickNotes || '';

    return `
      <div class="dashboard-wrapper">
        <!-- Student Profile Welcome Banner -->
        <div class="welcome-banner">
          <div class="welcome-content">
            <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 6px; flex-wrap: wrap;">
              <span class="badge badge-accent">${settings.shortUni || 'BAUST'}</span>
              <span class="badge badge-info">${settings.levelTerm || 'Level-2, Term-I'} • Section ${settings.section || 'A'}</span>
              <span class="badge badge-success">Semester ${settings.currentSemesterNumber || 3} of ${settings.totalSemesters || 8}</span>
            </div>
            <h1 class="welcome-headline">${settings.studentName || 'MD. TOUHID ISLAM'}</h1>
            <p class="welcome-subtext">
              ID: <code style="font-family: var(--font-mono);">${settings.studentId || '0802520205101021'}</code> •
              ${settings.program || 'B.Sc. Engg. in CSE'} (${settings.batch || '21st'} Batch) •
              <strong>${settings.semester || 'Summer 2026'}</strong>
            </p>
          </div>
          <div class="welcome-stats" style="display: flex; flex-direction: column; align-items: flex-end; gap: 6px;">
            <span class="badge badge-success">
              <span class="status-dot"></span>
              Status: Active
            </span>
            <span style="font-size: var(--text-xs); color: var(--text-muted); font-family: var(--font-mono);">
              Syllabus: ${settings.syllabus || 'B.Sc. in CSE - 2021'}
            </span>
          </div>
        </div>

        <!-- 4 Key Metric Cards -->
        <div class="grid-4" style="margin-bottom: var(--space-6);">
          <div class="stat-card">
            <div class="stat-header">
              <span class="stat-title">Running Courses</span>
              <div class="stat-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
                  <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
                </svg>
              </div>
            </div>
            <div class="stat-value">${courses.length}</div>
            <div class="stat-caption">${totalCreditsRunning.toFixed(2)} Credits • 5 Theory, 4 Sessional</div>
          </div>

          <div class="stat-card">
            <div class="stat-header">
              <span class="stat-title">Assignments Left</span>
              <div class="stat-icon" style="background-color: var(--success-subtle); color: var(--success);">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
              </div>
            </div>
            <div class="stat-value">0</div>
            <div class="stat-caption">All submitted • Finals approaching</div>
          </div>

          <div class="stat-card">
            <div class="stat-header">
              <span class="stat-title">Current CGPA</span>
              <div class="stat-icon" style="background-color: var(--info-subtle); color: var(--info);">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
                  <path d="M6 12v5c3 3 9 3 12 0v-5"/>
                </svg>
              </div>
            </div>
            <div class="stat-value">${currentCgpa}</div>
            <div class="stat-caption">${earnedCredits.toFixed(2)} Credits Earned • 2 Backlogs</div>
          </div>

          <div class="stat-card">
            <div class="stat-header">
              <span class="stat-title">Pocket Money Left</span>
              <div class="stat-icon" style="background-color: var(--warning-subtle); color: var(--warning);">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="2" y="5" width="20" height="14" rx="2"/>
                  <line x1="2" y1="10" x2="22" y2="10"/>
                </svg>
              </div>
            </div>
            <div class="stat-value">৳${pocketRemaining.toLocaleString()}</div>
            <div class="stat-caption">Of ৳${(allowance.pocketMoneyBudget || 6000).toLocaleString()} pocket (+৳6k Hall)</div>
          </div>
        </div>

        <!-- Two Column Main Grid -->
        <div class="grid-2">
          <!-- Left: Today's Routine & Quick Actions -->
          <div class="card">
            <div class="card-header">
              <div>
                <h2 class="card-title">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                    <line x1="16" y1="2" x2="16" y2="6"/>
                    <line x1="8" y1="2" x2="8" y2="6"/>
                    <line x1="3" y1="10" x2="21" y2="10"/>
                  </svg>
                  Today's Classes (${todayName})
                </h2>
                <p class="card-subtitle">Summer 2026 • Section A Routine Snapshot</p>
              </div>
              <a href="#academics" class="btn btn-secondary btn-sm" style="text-decoration: none;">Full Routine →</a>
            </div>

            <div class="card-body">
              ${todaySlots.length === 0 ? `
                <div class="sessional-note" style="text-align: center; padding: 24px;">
                  <strong>No scheduled classes on ${todayName}.</strong><br>
                  <span style="color: var(--text-muted);">Great day to review CT/Midterm prep or catch up on club activities.</span>
                </div>
              ` : `
                <div style="display: flex; flex-direction: column; gap: 10px;">
                  ${todaySlots.map(slot => {
                    const startTime = periodMap[slot.periodStart]?.time?.split(' - ')[0] || '';
                    const endPeriod = slot.periodStart + slot.span - 1;
                    const endTime = periodMap[endPeriod]?.time?.split(' - ')[1] || '';
                    const courseObj = courses.find(c => c.code === slot.code);
                    return `
                      <div class="expense-row" style="border-left: 3px solid ${slot.type === 'Sessional' ? '#a855f7' : 'var(--success)'};">
                        <div>
                          <div style="font-weight: var(--font-weight-semibold); color: var(--text-primary);">
                            <span style="font-family: var(--font-mono);">${slot.code}</span> — ${courseObj ? courseObj.name : ''}
                          </div>
                          <div style="color: var(--text-muted); margin-top: 2px;">
                            Room ${slot.room} • ${slot.type}
                          </div>
                        </div>
                        <span class="badge ${slot.type === 'Sessional' ? 'badge-accent' : 'badge-success'}" style="font-family: var(--font-mono);">
                          ${startTime} - ${endTime}
                        </span>
                      </div>
                    `;
                  }).join('')}
                </div>
              `}

              <div style="margin-top: var(--space-5); padding-top: var(--space-4); border-top: 1px solid var(--border-subtle); display: flex; justify-content: space-between; align-items: center;">
                <div style="font-size: var(--text-xs); color: var(--text-secondary);">
                  <strong>BAUST Clubs Joined:</strong> ${joinedClubsCount} of ${clubs.length}
                </div>
                <a href="#campus-life" class="btn btn-secondary btn-sm" style="text-decoration: none;">Open Campus Life →</a>
              </div>
            </div>
          </div>

          <!-- Right: Profile Details & Persistent Scratchpad -->
          <div class="card">
            <div class="card-header">
              <div>
                <h2 class="card-title">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                    <polyline points="14 2 14 8 20 8"/>
                    <line x1="16" y1="13" x2="8" y2="13"/>
                    <line x1="16" y1="17" x2="8" y2="17"/>
                  </svg>
                  Student Scratchpad & Profile
                </h2>
                <p class="card-subtitle">Saved locally to <code>database.json</code></p>
              </div>
              <span id="save-status-badge" class="badge badge-accent">Synced</span>
            </div>

            <div class="card-body">
              <div class="grid-2" style="gap: var(--space-3); margin-bottom: var(--space-4); font-size: var(--text-xs); background: var(--bg-primary); padding: 12px; border-radius: var(--radius-sm); border: 1px solid var(--border-subtle);">
                <div><span style="color: var(--text-muted);">Department:</span><br><strong>CSE</strong></div>
                <div><span style="color: var(--text-muted);">Roll / Reg:</span><br><strong style="font-family: var(--font-mono);">${settings.studentId || '0802520205101021'}</strong></div>
                <div><span style="color: var(--text-muted);">Batch & Sec:</span><br><strong>${settings.batch || '21st'} • Sec ${settings.section || 'A'}</strong></div>
                <div><span style="color: var(--text-muted);">Varsity Due:</span><br><strong style="color: var(--warning);">৳${Number(settings.totalDue || 90770).toLocaleString()}</strong></div>
              </div>

              <div class="form-group" style="margin-bottom: var(--space-3);">
                <label class="input-label" for="quick-notes-input">Quick Desk Note</label>
                <textarea
                  id="quick-notes-input"
                  class="input-field"
                  rows="3"
                  placeholder="Write quick reminders for finals or campus..."
                >${quickNotes}</textarea>
              </div>

              <div style="display: flex; justify-content: space-between; align-items: center;">
                <button id="save-notes-btn" class="btn btn-primary btn-sm">Save Note</button>
                <span style="font-size: 0.7rem; font-family: var(--font-mono); color: var(--text-muted); max-width: 260px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${dbPath}">
                  ${dbPath}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  afterRender() {
    const noteInput = document.getElementById('quick-notes-input');
    const saveBtn = document.getElementById('save-notes-btn');
    const statusBadge = document.getElementById('save-status-badge');

    if (!noteInput || !saveBtn) return;

    const saveNote = async () => {
      if (window.electronAPI) {
        statusBadge.textContent = 'Saving...';
        statusBadge.className = 'badge badge-warning';
        await window.electronAPI.storage.set('quickNotes', noteInput.value);
        setTimeout(() => {
          statusBadge.textContent = 'Saved';
          statusBadge.className = 'badge badge-success';
        }, 250);
      }
    };

    saveBtn.addEventListener('click', saveNote);
    noteInput.addEventListener('blur', saveNote);
  }
};
