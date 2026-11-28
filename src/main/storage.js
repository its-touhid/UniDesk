/**
 * UniDesk - Local File-Based Data Persistence
 * Architecture: Built-in Node.js 'fs' & 'path' modules
 * Storage Location: app.getPath('userData')/database.json
 */

const fs = require('fs');
const path = require('path');
const { app } = require('electron');

const CURRENT_SCHEMA_VERSION = 2;

class StorageManager {
  constructor() {
    this.userDataPath = app.getPath('userData');
    this.dbPath = path.join(this.userDataPath, 'database.json');
    this.tmpPath = path.join(this.userDataPath, 'database.json.tmp');
    this.cache = null;

    this.defaultSchema = {
      schemaVersion: CURRENT_SCHEMA_VERSION,
      appVersion: '1.0.0',
      initializedAt: new Date().toISOString(),
      lastModified: new Date().toISOString(),
      settings: {
        theme: 'dark',
        studentName: 'MD. TOUHID ISLAM',
        studentId: '0802520205101021',
        university: 'Bangladesh Army University of Science and Technology (BAUST)',
        shortUni: 'BAUST',
        department: 'Department of Computer Science and Engineering',
        program: 'B.Sc. Engg. in CSE',
        batch: '21st',
        section: 'A',
        levelTerm: 'Level-2, Term-I',
        currentSemesterNumber: 3,
        totalSemesters: 8,
        semester: 'Summer 2026',
        syllabus: 'B.Sc. in CSE - 2021',
        mobile: '01340203347',
        dob: '06/11/2005',
        totalDue: 90770.00
      },
      courses: [
        {
          id: 'chem-2133',
          code: 'CHEM 2133',
          name: 'Chemistry',
          type: 'Theory',
          credits: 3.00,
          color: '#0e7490',
          assessments: { ct1: '', ct2: '', ct3: '', midterm: '' }
        },
        {
          id: 'cse-2100',
          code: 'CSE 2100',
          name: 'Software Development Project I',
          type: 'Sessional',
          credits: 0.75,
          color: '#64748b',
          assessments: null
        },
        {
          id: 'cse-2101',
          code: 'CSE 2101',
          name: 'Digital Logic Design',
          type: 'Theory',
          credits: 3.00,
          color: '#15803d',
          assessments: { ct1: '', ct2: '', ct3: '', midterm: '' }
        },
        {
          id: 'cse-2102',
          code: 'CSE 2102',
          name: 'Digital Logic Design Sessional',
          type: 'Sessional',
          credits: 1.50,
          color: '#701a75',
          assessments: null
        },
        {
          id: 'cse-2103',
          code: 'CSE 2103',
          name: 'Data Structures and Algorithm I',
          type: 'Theory',
          credits: 3.00,
          color: '#b45309',
          assessments: { ct1: '', ct2: '', ct3: '', midterm: '' }
        },
        {
          id: 'cse-2104',
          code: 'CSE 2104',
          name: 'Data Structures and Algorithm I Sessional',
          type: 'Sessional',
          credits: 1.50,
          color: '#047857',
          assessments: null
        },
        {
          id: 'cse-2105',
          code: 'CSE 2105',
          name: 'Applied Statistics for Computer Science',
          type: 'Theory',
          credits: 3.00,
          color: '#1d4ed8',
          assessments: { ct1: '', ct2: '', ct3: '', midterm: '' }
        },
        {
          id: 'cse-2108',
          code: 'CSE 2108',
          name: 'Object Oriented Programming Language II Sessional',
          type: 'Sessional',
          credits: 1.50,
          color: '#4d7c0f',
          assessments: null
        },
        {
          id: 'math-2145',
          code: 'MATH 2145',
          name: 'Vector Calculus, Linear Algebra and Complex Variable',
          type: 'Theory',
          credits: 3.00,
          color: '#4338ca',
          assessments: { ct1: '', ct2: '', ct3: '', midterm: '' }
        }
      ],
      routine: {
        periods: [
          { id: 1, label: 'PD 1', time: '08:00 - 08:50' },
          { id: 2, label: 'PD 2', time: '09:00 - 09:50' },
          { id: 3, label: 'PD 3', time: '10:00 - 10:50' },
          { id: 'break', label: 'Break', time: '10:50 - 11:30', isBreak: true },
          { id: 4, label: 'PD 4', time: '11:30 - 12:20' },
          { id: 5, label: 'PD 5', time: '12:30 - 13:20' },
          { id: 6, label: 'PD 6', time: '13:30 - 14:20' },
          { id: 7, label: 'PD 7', time: '14:30 - 15:20' },
          { id: 8, label: 'PD 8', time: '15:30 - 16:20' },
          { id: 9, label: 'PD 9', time: '16:30 - 17:20' }
        ],
        schedule: [
          {
            day: 'Saturday',
            slots: []
          },
          {
            day: 'Sunday',
            slots: [
              { periodStart: 1, span: 1, code: 'CSE 2101', room: '309 (Academic)', type: 'Theory' },
              { periodStart: 2, span: 1, code: 'CSE 2103', room: '309 (Academic)', type: 'Theory' },
              { periodStart: 3, span: 1, code: 'MATH 2145', room: '309 (Academic)', type: 'Theory' },
              { periodStart: 4, span: 3, code: 'CSE 2100', room: '311 (Academic)', type: 'Sessional' }
            ]
          },
          {
            day: 'Monday',
            slots: [
              { periodStart: 1, span: 1, code: 'CSE 2105', room: '309 (Academic)', type: 'Theory' },
              { periodStart: 2, span: 1, code: 'CHEM 2133', room: '309 (Academic)', type: 'Theory' },
              { periodStart: 3, span: 1, code: 'CSE 2101', room: '309 (Academic)', type: 'Theory' },
              { periodStart: 4, span: 1, code: 'MATH 2145', room: '309 (Academic)', type: 'Theory' }
            ]
          },
          {
            day: 'Tuesday',
            slots: [
              { periodStart: 1, span: 1, code: 'CSE 2101', room: '309 (Academic)', type: 'Theory' },
              { periodStart: 2, span: 1, code: 'MATH 2145', room: '309 (Academic)', type: 'Theory' },
              { periodStart: 3, span: 1, code: 'CSE 2105', room: '309 (Academic)', type: 'Theory' },
              { periodStart: 4, span: 3, code: 'CSE 2108', room: '311 (Academic)', type: 'Sessional' }
            ]
          },
          {
            day: 'Wednesday',
            slots: [
              { periodStart: 1, span: 1, code: 'CSE 2103', room: '309 (Academic)', type: 'Theory' },
              { periodStart: 2, span: 1, code: 'CHEM 2133', room: '309 (Academic)', type: 'Theory' },
              { periodStart: 4, span: 3, code: 'CSE 2104', room: '302 (Academic)', type: 'Sessional' }
            ]
          },
          {
            day: 'Thursday',
            slots: [
              { periodStart: 1, span: 1, code: 'CSE 2103', room: '309 (Academic)', type: 'Theory' },
              { periodStart: 2, span: 1, code: 'CSE 2105', room: '309 (Academic)', type: 'Theory' },
              { periodStart: 3, span: 1, code: 'CHEM 2133', room: '309 (Academic)', type: 'Theory' },
              { periodStart: 4, span: 3, code: 'CSE 2102', room: '307 (Academic)', type: 'Sessional' }
            ]
          },
          {
            day: 'Friday',
            slots: [],
            isWeekend: true
          }
        ]
      },
      semesters: [
        {
          number: 1,
          label: 'Semester 1',
          termName: 'Summer 2025',
          levelTerm: 'Level-1, Term-I',
          status: 'Completed',
          totalCredit: 20.25,
          earnedCredit: 17.25,
          gpa: 2.63,
          cgpaAfter: 2.63,
          note: 'Consolidated after RIB Exam (EEE 1163 cleared with D; MATH 1141 pending)',
          courses: [
            { code: 'CSE 1100', title: 'Introduction to Computer System Sessional', type: 'Sessional', credit: 1.50, grade: 'B+', gp: 3.25 },
            { code: 'CSE 1101', title: 'Structured Programming Language', type: 'Theory', credit: 3.00, grade: 'D', gp: 2.00 },
            { code: 'CSE 1102', title: 'Structured Programming Language Sessional', type: 'Sessional', credit: 1.50, grade: 'B-', gp: 2.75 },
            { code: 'ENG 1127', title: 'English', type: 'Theory', credit: 3.00, grade: 'A-', gp: 3.50 },
            { code: 'PHY 1131', title: 'Physics', type: 'Theory', credit: 3.00, grade: 'D', gp: 2.00 },
            { code: 'PHY 1132', title: 'Physics Sessional', type: 'Sessional', credit: 0.75, grade: 'C+', gp: 2.50 },
            { code: 'MATH 1141', title: 'Differential Calculus, Integral Calculus, and Coordinate Geometry', type: 'Theory', credit: 3.00, grade: 'F', gp: 0.00 },
            { code: 'EEE 1163', title: 'Introduction to Electrical Engineering', type: 'Theory', credit: 3.00, grade: 'D (RIB)', gp: 2.00 },
            { code: 'EEE 1164', title: 'Introduction to Electrical Engineering Sessional', type: 'Sessional', credit: 1.50, grade: 'A+', gp: 4.00 }
          ]
        },
        {
          number: 2,
          label: 'Semester 2',
          termName: 'Winter 2026',
          levelTerm: 'Level-1, Term-II',
          status: 'Completed',
          totalCredit: 19.25,
          earnedCredit: 16.25,
          gpa: 3.05,
          cgpaAfter: 2.84,
          note: 'Consolidated after RIB Exam (CSE 1201, CSE 1203, EEE 1269 cleared; MATH 1243 pending)',
          courses: [
            { code: 'CSE 1201', title: 'Discrete Mathematics', type: 'Theory', credit: 3.00, grade: 'B (RIB)', gp: 3.00 },
            { code: 'CSE 1203', title: 'Object Oriented Programming Language I', type: 'Theory', credit: 3.00, grade: 'B (RIB)', gp: 3.00 },
            { code: 'CSE 1204', title: 'Object Oriented Programming Language I Sessional', type: 'Sessional', credit: 1.50, grade: 'D', gp: 2.00 },
            { code: 'CSE 1208', title: 'Numerical Methods Sessional', type: 'Sessional', credit: 1.50, grade: 'B+', gp: 3.25 },
            { code: 'HUM 1221', title: 'Bengali Language and Literature', type: 'Theory', credit: 2.00, grade: 'B+', gp: 3.25 },
            { code: 'ENG 1228', title: 'Developing English Skill Sessional', type: 'Sessional', credit: 0.75, grade: 'A+', gp: 4.00 },
            { code: 'MATH 1243', title: 'Ordinary Differential Equations and Partial Differential Equations', type: 'Theory', credit: 3.00, grade: 'F', gp: 0.00 },
            { code: 'CE 1250', title: 'Engineering Drawing and CAD Sessional', type: 'Sessional', credit: 0.75, grade: 'A+', gp: 4.00 },
            { code: 'EEE 1269', title: 'Electronic Circuits', type: 'Theory', credit: 3.00, grade: 'B- (RIB)', gp: 2.75 },
            { code: 'EEE 1270', title: 'Electronic Circuits Sessional', type: 'Sessional', credit: 0.75, grade: 'A+', gp: 4.00 }
          ]
        },
        {
          number: 3,
          label: 'Semester 3',
          termName: 'Summer 2026',
          levelTerm: 'Level-2, Term-I',
          status: 'Running',
          totalCredit: 20.25,
          earnedCredit: 0,
          gpa: null,
          expectedGpa: 3.25,
          note: 'Semester wrapping up — all assignments submitted, preparing for finals'
        },
        { number: 4, label: 'Semester 4', termName: 'Winter 2027', levelTerm: 'Level-2, Term-II', status: 'Upcoming', totalCredit: 20.00, earnedCredit: 0, gpa: null, expectedGpa: 3.40 },
        { number: 5, label: 'Semester 5', termName: 'Summer 2027', levelTerm: 'Level-3, Term-I', status: 'Upcoming', totalCredit: 20.00, earnedCredit: 0, gpa: null, expectedGpa: 3.50 },
        { number: 6, label: 'Semester 6', termName: 'Winter 2028', levelTerm: 'Level-3, Term-II', status: 'Upcoming', totalCredit: 20.00, earnedCredit: 0, gpa: null, expectedGpa: 3.50 },
        { number: 7, label: 'Semester 7', termName: 'Summer 2028', levelTerm: 'Level-4, Term-I', status: 'Upcoming', totalCredit: 20.00, earnedCredit: 0, gpa: null, expectedGpa: 3.60 },
        { number: 8, label: 'Semester 8', termName: 'Winter 2029', levelTerm: 'Level-4, Term-II', status: 'Upcoming', totalCredit: 20.00, earnedCredit: 0, gpa: null, expectedGpa: 3.70 }
      ],
      backlogs: [
        {
          code: 'MATH 1141',
          title: 'Differential Calculus, Integral Calculus, and Coordinate Geometry',
          credit: 3.00,
          history: 'Summer 2025 Regular (F) • RIB Exam (F)'
        },
        {
          code: 'MATH 1243',
          title: 'Ordinary Differential Equations and Partial Differential Equations',
          credit: 3.00,
          history: 'Winter 2026 Regular (F) • RIB Exam (F)'
        }
      ],
      assignments: [],
      campusLife: {
        allowance: {
          currency: '৳',
          totalMonthly: 12000,
          hallFee: 6000,
          hallPaid: true,
          pocketMoneyBudget: 6000,
          expenses: [
            { id: 'exp-1', title: 'Campus Cafeteria & Tea', category: 'Food & Dining', amount: 240, date: '2026-11-25' },
            { id: 'exp-2', title: 'Lab Report Printing & Spiral', category: 'Academic Supplies', amount: 160, date: '2026-11-26' }
          ]
        },
        clubs: [
          {
            id: 'baust-cc',
            name: 'BAUST Computer Club',
            category: 'Technical & Engineering',
            description: 'Focuses on competitive programming, weekly coding contests, and software development.',
            joined: true
          },
          {
            id: 'baust-robotics',
            name: 'BAUST Mechatronics and Robotics Club',
            shortName: 'Robotics Club BAUST',
            category: 'Technical & Engineering',
            description: 'Organizes robotics workshops, hardware training, and preparation for national and international competitions like the World Robot Olympiad (WRO).',
            joined: false
          },
          {
            id: 'ieee-baust',
            name: 'IEEE BAUST Student Branch',
            category: 'Technical & Engineering',
            description: 'Connects engineering students with technical seminars, workshops, and international IEEE conferences.',
            joined: false
          },
          {
            id: 'ieom-baust',
            name: 'IEOM Student Chapter, BAUST',
            category: 'Technical & Engineering',
            description: 'Affiliated with the Industrial Engineering and Operations Management (IEOM) Society International, primarily active under the Department of IPE.',
            joined: false
          },
          {
            id: 'baust-career',
            name: 'Career Society of BAUST',
            shortName: 'BAUST Career Club',
            category: 'Business & Career',
            description: 'Organizes campus job fairs, career carnivals, and professional development sessions.',
            joined: false
          },
          {
            id: 'baust-accounting',
            name: 'BAUST Accounting Club',
            category: 'Business & Career',
            description: 'Hosts finance, capital market, and investment education programs in collaboration with industry bodies.',
            joined: false
          },
          {
            id: 'baust-debate',
            name: 'BAUST Debating Society',
            category: 'Language, Debate & Culture',
            description: 'Conducts intra-university debates, public speaking sessions, and regional debate tournaments.',
            joined: false
          },
          {
            id: 'baust-english',
            name: 'BAUST English Language Club',
            category: 'Language, Debate & Culture',
            description: 'Focuses on English communication skills, literature, and stage dramas.',
            joined: false
          }
        ]
      },
      quickNotes: 'All Summer 2026 (Level-2, Term-I) assignments are submitted! Focus now: finalizing CT & Midterm scores and preparing for Semester Finals + clearing MATH 1141 & MATH 1243.'
    };
  }

  init() {
    try {
      if (!fs.existsSync(this.userDataPath)) {
        fs.mkdirSync(this.userDataPath, { recursive: true });
      }

      if (!fs.existsSync(this.dbPath)) {
        this.cache = JSON.parse(JSON.stringify(this.defaultSchema));
        this._writeAtomic(this.cache);
        console.log(`[Storage] Initialized new database at: ${this.dbPath}`);
      } else {
        const raw = fs.readFileSync(this.dbPath, 'utf8');
        try {
          const parsed = JSON.parse(raw);
          if (!parsed.schemaVersion || parsed.schemaVersion < CURRENT_SCHEMA_VERSION) {
            console.log('[Storage] Upgrading database schema to version', CURRENT_SCHEMA_VERSION);
            this.cache = JSON.parse(JSON.stringify(this.defaultSchema));
            if (parsed.settings && parsed.settings.theme) {
              this.cache.settings.theme = parsed.settings.theme;
            }
            this._writeAtomic(this.cache);
          } else {
            this.cache = { ...JSON.parse(JSON.stringify(this.defaultSchema)), ...parsed };
          }
          console.log(`[Storage] Loaded database from: ${this.dbPath}`);
        } catch (parseErr) {
          console.error('[Storage] Corrupt JSON detected. Creating backup and re-initializing.');
          const backupPath = path.join(this.userDataPath, `database.backup.${Date.now()}.json`);
          fs.writeFileSync(backupPath, raw, 'utf8');
          this.cache = JSON.parse(JSON.stringify(this.defaultSchema));
          this._writeAtomic(this.cache);
        }
      }
      return this.cache;
    } catch (err) {
      console.error('[Storage] Failed to initialize storage:', err);
      this.cache = JSON.parse(JSON.stringify(this.defaultSchema));
      return this.cache;
    }
  }

  _writeAtomic(data) {
    try {
      data.lastModified = new Date().toISOString();
      const serialized = JSON.stringify(data, null, 2);
      fs.writeFileSync(this.tmpPath, serialized, 'utf8');
      fs.renameSync(this.tmpPath, this.dbPath);
      return true;
    } catch (err) {
      console.error('[Storage] Error during atomic write:', err);
      try {
        fs.writeFileSync(this.dbPath, JSON.stringify(data, null, 2), 'utf8');
        return true;
      } catch (directErr) {
        console.error('[Storage] Critical write failure:', directErr);
        return false;
      }
    }
  }

  readAll() {
    if (!this.cache) this.init();
    return JSON.parse(JSON.stringify(this.cache));
  }

  writeAll(newData) {
    if (!newData || typeof newData !== 'object') {
      throw new Error('Data must be a valid object');
    }
    this.cache = { ...this.cache, ...newData };
    this._writeAtomic(this.cache);
    return this.readAll();
  }

  get(key) {
    if (!this.cache) this.init();
    return this.cache[key] !== undefined ? JSON.parse(JSON.stringify(this.cache[key])) : null;
  }

  set(key, value) {
    if (!this.cache) this.init();
    this.cache[key] = value;
    this._writeAtomic(this.cache);
    return true;
  }

  getDatabasePath() {
    return this.dbPath;
  }
}

module.exports = new StorageManager();
