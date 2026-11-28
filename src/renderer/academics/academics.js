/**
 * UniDesk - Academics View Module
 * Features:
 * 1. Summer 2026 (Level-2, Term-I, Sec A) Class Routine
 * 2. Running Courses & Credits + Theory CT (1-3) & Midterm Score Entry (Sessional excluded)
 * 3. 8-Semester GPA & CGPA Progression + Previous Results & Backlog Tracker
 */

export const AcademicsView = {
  title: 'Academics & Performance',
  breadcrumbs: 'UniDesk / Academics',
  activeTab: 'routine',

  async render() {
    let db = {};
    if (window.electronAPI) {
      db = await window.electronAPI.storage.readAll();
    }

    const settings = db.settings || {};
    const courses = db.courses || [];
    const routine = db.routine || { periods: [], schedule: [] };
    const semesters = db.semesters || [];
    const backlogs = db.backlogs || [];

    const totalRunningCredits = courses.reduce((s, c) => s + (c.credits || 0), 0);
    const theoryCourses = courses.filter(c => c.type === 'Theory');
    const sessionalCourses = courses.filter(c => c.type === 'Sessional');

    return `
      <div class="academics-wrapper">
        <!-- Top Academic Standing Summary -->
        <div class="grid-4" style="margin-bottom: var(--space-5);">
          <div class="stat-card">
            <div class="stat-header">
              <span class="stat-title">Current Semester</span>
            </div>
            <div class="stat-value" style="font-size: var(--text-xl);">${settings.semester || 'Summer 2026'}</div>
            <div class="stat-caption">${settings.levelTerm || 'Level-2, Term-I'} • Sem 3 of 8</div>
          </div>

          <div class="stat-card">
            <div class="stat-header">
              <span class="stat-title">Running Credits</span>
            </div>
            <div class="stat-value">${totalRunningCredits.toFixed(2)}</div>
            <div class="stat-caption">${theoryCourses.length} Theory • ${sessionalCourses.length} Sessional</div>
          </div>

          <div class="stat-card">
            <div class="stat-header">
              <span class="stat-title">Assignments Status</span>
            </div>
            <div class="stat-value" style="color: var(--success);">All Done</div>
            <div class="stat-caption">0 pending • Ready for finals</div>
          </div>

          <div class="stat-card">
            <div class="stat-header">
              <span class="stat-title">Cumulative CGPA</span>
            </div>
            <div class="stat-value" id="top-cgpa-display">2.84</div>
            <div class="stat-caption">33.50 Cr Earned • ${backlogs.length} Referred</div>
          </div>
        </div>

        <!-- Sub-navigation Tabs -->
        <div class="tabs-bar">
          <button class="tab-btn ${this.activeTab === 'routine' ? 'active' : ''}" data-tab="routine">
            📅 Class Routine (Sec A)
          </button>
          <button class="tab-btn ${this.activeTab === 'courses' ? 'active' : ''}" data-tab="courses">
            📝 Running Courses & CT/Mid Marks
          </button>
          <button class="tab-btn ${this.activeTab === 'cgpa' ? 'active' : ''}" data-tab="cgpa">
            🎓 8-Semester GPA & Transcript
          </button>
        </div>

        <!-- TAB 1: CLASS ROUTINE -->
        <div id="tab-routine" class="tab-panel" style="display: ${this.activeTab === 'routine' ? 'block' : 'none'};">
          ${this._renderRoutineTab(routine, courses)}
        </div>

        <!-- TAB 2: RUNNING COURSES & THEORY MARKS -->
        <div id="tab-courses" class="tab-panel" style="display: ${this.activeTab === 'courses' ? 'block' : 'none'};">
          ${this._renderCoursesTab(courses)}
        </div>

        <!-- TAB 3: 8-SEMESTER CGPA & PREVIOUS RESULTS -->
        <div id="tab-cgpa" class="tab-panel" style="display: ${this.activeTab === 'cgpa' ? 'block' : 'none'};">
          ${this._renderCgpaTab(semesters, backlogs)}
        </div>
      </div>
    `;
  },

  _renderRoutineTab(routine, courses) {
    const periods = routine.periods || [];
    const schedule = routine.schedule || [];
    const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const todayName = dayNames[new Date().getDay()];

    const courseMap = {};
    courses.forEach(c => { courseMap[c.code] = c; });

    return `
      <div class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">Weekly Class Routine — Summer 2026 (Level-2, Term-I)</h2>
            <p class="card-subtitle">Department of CSE • Section A • All 9 Periods & Lab Sessions</p>
          </div>
          <div style="display: flex; gap: 8px;">
            <span class="badge badge-success">Theory Class</span>
            <span class="badge badge-accent">Sessional / Lab</span>
          </div>
        </div>

        <div class="routine-table-wrapper">
          <table class="routine-table">
            <thead>
              <tr>
                <th>Day / Time</th>
                ${periods.map(p => p.isBreak
                  ? `<th rowspan="8" class="break-cell">BREAK (${p.time})</th>`
                  : `<th>${p.label}<span class="routine-time">${p.time}</span></th>`
                ).join('')}
              </tr>
            </thead>
            <tbody>
              ${schedule.map(dayObj => {
                // Build cells splitting around break column cleanly
                const preBreak = [];
                const postBreak = [];
                const slots = dayObj.slots || [];

                // Periods 1, 2, 3
                let p = 1;
                while (p <= 3) {
                  const slot = slots.find(s => s.periodStart === p);
                  if (slot) {
                    const c = courseMap[slot.code];
                    preBreak.push(`
                      <td colspan="${slot.span}">
                        <div class="routine-slot ${slot.type === 'Sessional' ? 'slot-sessional' : 'slot-theory'}" title="${c ? c.name : ''}">
                          <span class="slot-code">${slot.code}</span>
                          <span class="slot-meta">Sec A • ${slot.room}</span>
                        </div>
                      </td>
                    `);
                    p += slot.span;
                  } else {
                    preBreak.push(`<td style="color: var(--text-muted); opacity: 0.35;">${dayObj.isWeekend ? 'OFF' : '—'}</td>`);
                    p++;
                  }
                }

                // Periods 4 to 9
                p = 4;
                while (p <= 9) {
                  const slot = slots.find(s => s.periodStart === p);
                  if (slot) {
                    const c = courseMap[slot.code];
                    postBreak.push(`
                      <td colspan="${slot.span}">
                        <div class="routine-slot ${slot.type === 'Sessional' ? 'slot-sessional' : 'slot-theory'}" title="${c ? c.name : ''}">
                          <span class="slot-code">${slot.code}</span>
                          <span class="slot-meta">Sec A • ${slot.room} (${slot.type})</span>
                        </div>
                      </td>
                    `);
                    p += slot.span;
                  } else {
                    postBreak.push(`<td style="color: var(--text-muted); opacity: 0.35;">${dayObj.isWeekend ? 'OFF' : '—'}</td>`);
                    p++;
                  }
                }

                return `
                  <tr>
                    <td class="routine-day-cell ${dayObj.day === todayName ? 'today-highlight' : ''}">
                      ${dayObj.day}
                      ${dayObj.day === todayName ? '<div style="font-size: 0.62rem; font-weight: 600;">(Today)</div>' : ''}
                    </td>
                    ${preBreak.join('')}
                    ${postBreak.join('')}
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  },

  _computeTheorySummary(assessments) {
    if (!assessments) return { ctBest2Avg: '—', totalEntered: '0' };
    const cts = [assessments.ct1, assessments.ct2, assessments.ct3]
      .map(v => v === '' || v === null || v === undefined ? null : Number(v))
      .filter(v => v !== null && !Number.isNaN(v));

    let ctBest2Avg = '—';
    let best2Sum = 0;
    if (cts.length > 0) {
      const sorted = [...cts].sort((a, b) => b - a);
      const topTwo = sorted.slice(0, 2);
      best2Sum = topTwo.reduce((s, n) => s + n, 0) / topTwo.length;
      ctBest2Avg = best2Sum.toFixed(1);
    }

    const mid = (assessments.midterm !== '' && assessments.midterm !== null && !Number.isNaN(Number(assessments.midterm)))
      ? Number(assessments.midterm)
      : 0;

    return {
      ctBest2Avg,
      midPlusCt: (cts.length > 0 || mid > 0) ? (best2Sum + mid).toFixed(1) : '—'
    };
  },

  _renderCoursesTab(courses) {
    const theoryCourses = courses.filter(c => c.type === 'Theory');
    const sessionalCourses = courses.filter(c => c.type === 'Sessional');

    return `
      <div class="card" style="margin-bottom: var(--space-5);">
        <div class="card-header">
          <div>
            <h2 class="card-title">Theory Courses — Class Tests (CT 1, 2, 3) & Midterm Marks</h2>
            <p class="card-subtitle">Enter your 3 CT scores and Midterm score. Changes save automatically to database.json.</p>
          </div>
          <span id="marks-save-badge" class="badge badge-success">Auto-Save Ready</span>
        </div>

        <div class="course-marks-grid">
          ${theoryCourses.map(course => {
            const a = course.assessments || { ct1: '', ct2: '', ct3: '', midterm: '' };
            const summary = this._computeTheorySummary(a);
            return `
              <div class="course-card" data-course-id="${course.id}" style="border-left: 4px solid ${course.color};">
                <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 8px;">
                  <div>
                    <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 4px;">
                      <span class="badge badge-success" style="font-family: var(--font-mono);">${course.code}</span>
                      <span style="font-size: var(--text-xs); color: var(--text-muted);">${course.credits.toFixed(2)} Credits • Theory</span>
                    </div>
                    <h3 style="font-size: var(--text-sm); font-weight: var(--font-weight-semibold);">${course.name}</h3>
                  </div>
                  <div style="text-align: right; font-family: var(--font-mono); font-size: 0.72rem;">
                    <div style="color: var(--text-muted);">Best-2 CT Avg</div>
                    <strong class="ct-avg-val" style="color: var(--accent); font-size: var(--text-sm);">${summary.ctBest2Avg}</strong>
                  </div>
                </div>

                <div class="marks-inputs-row">
                  <div class="mark-box">
                    <label>CT 1</label>
                    <input type="number" step="0.5" min="0" max="30" class="mark-input" data-field="ct1" placeholder="—" value="${a.ct1}">
                  </div>
                  <div class="mark-box">
                    <label>CT 2</label>
                    <input type="number" step="0.5" min="0" max="30" class="mark-input" data-field="ct2" placeholder="—" value="${a.ct2}">
                  </div>
                  <div class="mark-box">
                    <label>CT 3</label>
                    <input type="number" step="0.5" min="0" max="30" class="mark-input" data-field="ct3" placeholder="—" value="${a.ct3}">
                  </div>
                  <div class="mark-box">
                    <label>Midterm</label>
                    <input type="number" step="0.5" min="0" max="50" class="mark-input" data-field="midterm" placeholder="—" value="${a.midterm}">
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <!-- Sessional Courses (No Exam Numbers Required) -->
      <div class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">Sessional / Lab Courses</h2>
            <p class="card-subtitle">Continuous lab performance & project evaluation — no CT or Midterm score entry needed</p>
          </div>
          <span class="badge badge-accent">${sessionalCourses.length} Sessional Courses</span>
        </div>

        <div class="course-marks-grid">
          ${sessionalCourses.map(course => `
            <div class="course-card" style="border-left: 4px solid ${course.color};">
              <div style="display: flex; justify-content: space-between; align-items: center;">
                <span class="badge badge-accent" style="font-family: var(--font-mono);">${course.code}</span>
                <span style="font-size: var(--text-xs); color: var(--text-muted);">${course.credits.toFixed(2)} Credits • Sessional</span>
              </div>
              <h3 style="font-size: var(--text-sm); font-weight: var(--font-weight-semibold);">${course.name}</h3>
              <div class="sessional-note">
                Continuous Lab & Viva Assessment — Exam score entry disabled for sessional courses.
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  },

  _renderCgpaTab(semesters, backlogs) {
    return `
      <!-- 8-Semester Progression Grid -->
      <div class="card" style="margin-bottom: var(--space-5);">
        <div class="card-header">
          <div>
            <h2 class="card-title">8-Semester GPA & CGPA Progression</h2>
            <p class="card-subtitle">Previous official results + interactive projected GPA for Semester 3–8</p>
          </div>
          <div style="display: flex; align-items: center; gap: 10px;">
            <span class="badge badge-info">Current CGPA: 2.84</span>
            <span class="badge badge-accent" id="projected-cgpa-badge">Projected Final CGPA: —</span>
          </div>
        </div>

        <div class="semester-grid">
          ${semesters.map(sem => {
            const isCompleted = sem.status === 'Completed';
            const isRunning = sem.status === 'Running';
            const tileClass = isRunning ? 'sem-running' : (isCompleted ? 'sem-completed' : '');
            const badgeClass = isCompleted ? 'badge-success' : (isRunning ? 'badge-accent' : 'badge-info');

            return `
              <div class="semester-tile ${tileClass}">
                <div style="display: flex; justify-content: space-between; align-items: center;">
                  <strong style="font-size: var(--text-xs);">${sem.label}</strong>
                  <span class="badge ${badgeClass}" style="font-size: 0.65rem;">${sem.status}</span>
                </div>
                <div style="font-size: 0.72rem; color: var(--text-muted);">
                  ${sem.termName} • ${sem.levelTerm}
                </div>
                ${isCompleted ? `
                  <div style="margin-top: 6px; padding-top: 6px; border-top: 1px solid var(--border-subtle); display: flex; justify-content: space-between; font-family: var(--font-mono); font-size: var(--text-xs);">
                    <span>GPA: <strong style="color: var(--success);">${sem.gpa.toFixed(2)}</strong></span>
                    <span>Cr: <strong>${sem.earnedCredit}/${sem.totalCredit}</strong></span>
                  </div>
                ` : `
                  <div style="margin-top: 6px; padding-top: 6px; border-top: 1px solid var(--border-subtle); display: flex; align-items: center; justify-content: space-between; gap: 6px;">
                    <span style="font-size: 0.68rem; color: var(--text-secondary);">Target GPA (${sem.totalCredit} cr):</span>
                    <input
                      type="number"
                      step="0.05"
                      min="0"
                      max="4"
                      class="mark-input projected-gpa-input"
                      data-sem-num="${sem.number}"
                      style="width: 64px; padding: 4px;"
                      value="${sem.expectedGpa ?? ''}"
                      placeholder="3.50"
                    >
                  </div>
                `}
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <!-- Referred / Backlog Alert -->
      <div class="card" style="margin-bottom: var(--space-5); border-color: rgba(239, 68, 68, 0.35);">
        <div class="card-header">
          <div>
            <h2 class="card-title" style="color: var(--danger);">Referred / Backlog Courses (${backlogs.length})</h2>
            <p class="card-subtitle">Courses pending clearance from previous terms (6.00 total credits)</p>
          </div>
          <span class="badge badge-danger">Action Required</span>
        </div>

        <table class="data-table">
          <thead>
            <tr>
              <th>Code</th>
              <th>Course Title</th>
              <th>Credit</th>
              <th>Exam History</th>
            </tr>
          </thead>
          <tbody>
            ${backlogs.map(b => `
              <tr>
                <td style="font-family: var(--font-mono); font-weight: 700;">${b.code}</td>
                <td>${b.title}</td>
                <td style="font-family: var(--font-mono);">${b.credit.toFixed(2)}</td>
                <td><span class="badge badge-danger">${b.history}</span></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>

      <!-- Previous Semester Official Transcripts -->
      <div class="grid-2">
        ${semesters.filter(s => s.status === 'Completed').map(sem => `
          <div class="card">
            <div class="card-header">
              <div>
                <h2 class="card-title">${sem.label}: ${sem.termName} (${sem.levelTerm})</h2>
                <p class="card-subtitle">${sem.note || ''}</p>
              </div>
              <span class="badge badge-success">Term GPA: ${sem.gpa.toFixed(2)}</span>
            </div>

            <div style="overflow-x: auto;">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Code</th>
                    <th>Course Title</th>
                    <th>Cr</th>
                    <th>Grade</th>
                    <th>GP</th>
                  </tr>
                </thead>
                <tbody>
                  ${(sem.courses || []).map(c => `
                    <tr>
                      <td style="font-family: var(--font-mono); font-weight: 600;">${c.code}</td>
                      <td>${c.title}</td>
                      <td style="font-family: var(--font-mono);">${c.credit.toFixed(2)}</td>
                      <td>
                        <span class="badge ${c.grade.startsWith('F') ? 'badge-danger' : 'badge-success'}">${c.grade}</span>
                      </td>
                      <td style="font-family: var(--font-mono);">${c.gp.toFixed(2)}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  },

  afterRender() {
    // 1. Tab switching
    document.querySelectorAll('.tab-btn[data-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-tab');
        this.activeTab = target;

        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        document.querySelectorAll('.tab-panel').forEach(p => {
          p.style.display = p.id === `tab-${target}` ? 'block' : 'none';
        });
      });
    });

    // 2. Theory CT & Midterm score persistence
    const saveBadge = document.getElementById('marks-save-badge');
    document.querySelectorAll('.course-card[data-course-id]').forEach(card => {
      const courseId = card.getAttribute('data-course-id');
      const inputs = card.querySelectorAll('.mark-input');
      const avgEl = card.querySelector('.ct-avg-val');

      const handleUpdate = async () => {
        if (!window.electronAPI) return;
        const courses = (await window.electronAPI.storage.get('courses')) || [];
        const targetCourse = courses.find(c => c.id === courseId);
        if (!targetCourse) return;

        const updatedAssessments = { ct1: '', ct2: '', ct3: '', midterm: '' };
        inputs.forEach(inp => {
          updatedAssessments[inp.getAttribute('data-field')] = inp.value;
        });

        targetCourse.assessments = updatedAssessments;
        if (avgEl) {
          avgEl.textContent = this._computeTheorySummary(updatedAssessments).ctBest2Avg;
        }

        if (saveBadge) {
          saveBadge.textContent = 'Saving...';
          saveBadge.className = 'badge badge-warning';
        }

        await window.electronAPI.storage.set('courses', courses);

        if (saveBadge) {
          setTimeout(() => {
            saveBadge.textContent = 'Saved to Disk';
            saveBadge.className = 'badge badge-success';
          }, 200);
        }
      };

      inputs.forEach(inp => {
        inp.addEventListener('change', handleUpdate);
        inp.addEventListener('blur', handleUpdate);
      });
    });

    // 3. Minimal 8-Semester Projected CGPA Calculator
    const recalculateProjectedCgpa = async (persist = false) => {
      const projInputs = document.querySelectorAll('.projected-gpa-input');
      const badgeEl = document.getElementById('projected-cgpa-badge');
      if (!badgeEl) return;

      // Exact official completed totals from Summer 2025 + Winter 2026:
      // 17.25 * 2.6304 + 16.25 * 3.0538 = 95.00 grade points over 33.50 earned credits (= 2.84)
      let totalPoints = 95.00;
      let totalCredits = 33.50;

      const updatedExpected = {};
      projInputs.forEach(inp => {
        const semNum = Number(inp.getAttribute('data-sem-num'));
        const val = parseFloat(inp.value);
        if (!Number.isNaN(val) && val >= 0 && val <= 4) {
          const semCredits = semNum === 3 ? 20.25 : 20.00;
          totalPoints += val * semCredits;
          totalCredits += semCredits;
          updatedExpected[semNum] = val;
        }
      });

      const projectedCgpa = (totalPoints / totalCredits).toFixed(2);
      badgeEl.textContent = `Projected 8-Sem CGPA: ${projectedCgpa}`;

      if (persist && window.electronAPI) {
        const semesters = (await window.electronAPI.storage.get('semesters')) || [];
        semesters.forEach(s => {
          if (updatedExpected[s.number] !== undefined) {
            s.expectedGpa = updatedExpected[s.number];
          }
        });
        await window.electronAPI.storage.set('semesters', semesters);
      }
    };

    recalculateProjectedCgpa(false);
    document.querySelectorAll('.projected-gpa-input').forEach(inp => {
      inp.addEventListener('input', () => recalculateProjectedCgpa(false));
      inp.addEventListener('change', () => recalculateProjectedCgpa(true));
    });
  }
};
