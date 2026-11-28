// Student Grading System - Frontend Application Logic

// Subject configurations
const SUBJECTS = [
  { id: 'subject-1', name: 'Subject 1 (English)' },
  { id: 'subject-2', name: 'Subject 2 (Mathematics)' },
  { id: 'subject-3', name: 'Subject 3 (Science)' },
  { id: 'subject-4', name: 'Subject 4 (Social Studies)' },
  { id: 'subject-5', name: 'Subject 5 (Computer Science)' }
];

// DOM elements
const form = document.getElementById('grading-form');
const studentNameInput = document.getElementById('student-name');
const rollNoInput = document.getElementById('roll-no');
const fillSampleBtn = document.getElementById('fill-sample-btn');
const resetBtn = document.getElementById('reset-btn');
const formFeedback = document.getElementById('form-feedback');

// Report card elements
const emptyState = document.getElementById('empty-state');
const reportCard = document.getElementById('report-card');
const reportName = document.getElementById('report-name');
const reportRoll = document.getElementById('report-roll');
const reportDate = document.getElementById('report-date');
const reportGrade = document.getElementById('report-grade');
const reportGradeBadge = document.getElementById('report-grade-badge');
const reportStatus = document.getElementById('report-status');
const reportTotal = document.getElementById('report-total');
const reportAverage = document.getElementById('report-average');
const reportPerformance = document.getElementById('report-performance');
const marksTableBody = document.getElementById('marks-table-body');
const printBtn = document.getElementById('print-btn');
const saveRecordBtn = document.getElementById('save-record-btn');

// History elements
const recordCount = document.getElementById('record-count');
const emptyHistoryText = document.getElementById('empty-history-text');
const historyTableWrapper = document.getElementById('history-table-wrapper');
const historyTableBody = document.getElementById('history-table-body');
const exportCsvBtn = document.getElementById('export-csv-btn');
const clearAllRecordsBtn = document.getElementById('clear-all-records-btn');

// State
let currentReportData = null;
const STORAGE_KEY = 'student_grading_records_v1';

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  loadRecords();
  setupEventListeners();
});

function setupEventListeners() {
  form.addEventListener('submit', handleFormSubmit);
  resetBtn.addEventListener('click', handleReset);
  fillSampleBtn.addEventListener('click', fillSampleData);
  printBtn.addEventListener('click', () => window.print());
  saveRecordBtn.addEventListener('click', handleSaveRecord);
  exportCsvBtn.addEventListener('click', exportToCsv);
  clearAllRecordsBtn.addEventListener('click', clearAllRecords);
}

// Grading Logic - Exactly replicates StudentGradingSystem.java
function calculateGrade(average) {
  let grade = 'F';
  let performance = 'Fail';

  if (average >= 90) {
    grade = 'A';
    performance = 'Outstanding (A)';
  } else if (average >= 80) {
    grade = 'B';
    performance = 'Very Good (B)';
  } else if (average >= 70) {
    grade = 'C';
    performance = 'Good (C)';
  } else if (average >= 60) {
    grade = 'D';
    performance = 'Satisfactory (D)';
  } else if (average >= 40) {
    grade = 'E';
    performance = 'Pass (E)';
  } else {
    grade = 'F';
    performance = 'Needs Improvement (F)';
  }

  return { grade, performance, isPass: grade !== 'F' };
}

// Form Submission & Validation
function handleFormSubmit(e) {
  e.preventDefault();
  hideFeedback();

  const name = studentNameInput.value.trim();
  const rollNo = rollNoInput.value.trim();

  // Validate student name & roll number
  let hasError = false;
  const nameError = document.getElementById('name-error');
  const rollError = document.getElementById('roll-error');

  if (!name) {
    studentNameInput.closest('.form-group').classList.add('has-error');
    nameError.style.display = 'block';
    hasError = true;
  } else {
    studentNameInput.closest('.form-group').classList.remove('has-error');
    nameError.style.display = 'none';
  }

  if (!rollNo || isNaN(rollNo) || Number(rollNo) <= 0) {
    rollNoInput.closest('.form-group').classList.add('has-error');
    rollError.style.display = 'block';
    hasError = true;
  } else {
    rollNoInput.closest('.form-group').classList.remove('has-error');
    rollError.style.display = 'none';
  }

  // Validate marks
  const marks = [];
  for (let i = 0; i < SUBJECTS.length; i++) {
    const input = document.getElementById(SUBJECTS[i].id);
    const val = input.value.trim();
    const num = Number(val);

    if (val === '' || isNaN(num) || num < 0 || num > 100) {
      showFeedback(`Please enter a valid mark (0 - 100) for ${SUBJECTS[i].name}`, 'error');
      input.focus();
      return;
    }
    marks.push(num);
  }

  if (hasError) return;

  // Calculation matching Java code:
  // int total = 0; for(int i=0;i<5;i++) total += marks[i];
  // double average = total / 5.0;
  const total = marks.reduce((acc, m) => acc + m, 0);
  const average = total / 5.0;
  const { grade, performance, isPass } = calculateGrade(average);

  currentReportData = {
    id: Date.now().toString(),
    timestamp: new Date().toLocaleString(),
    name,
    rollNo: Number(rollNo),
    marks,
    total,
    average: parseFloat(average.toFixed(2)),
    grade,
    performance,
    isPass
  };

  renderReportCard(currentReportData);
}

// Render Report Card
function renderReportCard(data) {
  reportName.textContent = data.name;
  reportRoll.textContent = '#' + data.rollNo;
  reportDate.textContent = 'Generated on ' + data.timestamp;

  reportGrade.textContent = data.grade;
  reportGradeBadge.className = 'grade-badge grade-' + data.grade.toLowerCase();

  reportStatus.textContent = data.isPass ? 'PASS' : 'FAIL';
  reportStatus.className = 'meta-val status-pill ' + (data.isPass ? 'pass' : 'fail');

  reportTotal.textContent = `${data.total} / 500`;
  reportAverage.textContent = `${data.average.toFixed(2)}%`;
  reportPerformance.textContent = data.performance;

  // Populate table
  marksTableBody.innerHTML = '';
  SUBJECTS.forEach((sub, idx) => {
    const mark = data.marks[idx];
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong>${idx + 1}</strong></td>
      <td>${sub.name}</td>
      <td>100</td>
      <td><strong>${mark}</strong></td>
      <td>
        <div class="progress-cell">
          <div class="bar-bg">
            <div class="bar-fill" style="width: ${mark}%;"></div>
          </div>
          <span>${mark}%</span>
        </div>
      </td>
    `;
    marksTableBody.appendChild(tr);
  });

  // Switch display
  emptyState.style.display = 'none';
  reportCard.style.display = 'block';

  // Smooth scroll to report on small screens
  if (window.innerWidth <= 900) {
    reportCard.scrollIntoView({ behavior: 'smooth' });
  }
}

// Fill sample data
function fillSampleData() {
  studentNameInput.value = 'Vijay Sri';
  rollNoInput.value = '101';
  document.getElementById('subject-1').value = '92';
  document.getElementById('subject-2').value = '88';
  document.getElementById('subject-3').value = '95';
  document.getElementById('subject-4').value = '84';
  document.getElementById('subject-5').value = '90';
  hideFeedback();
  handleFormSubmit(new Event('submit'));
}

// Reset Form
function handleReset() {
  form.reset();
  hideFeedback();
  studentNameInput.closest('.form-group').classList.remove('has-error');
  rollNoInput.closest('.form-group').classList.remove('has-error');
  reportCard.style.display = 'none';
  emptyState.style.display = 'block';
  currentReportData = null;
}

// Show / Hide Feedback
function showFeedback(msg, type = 'error') {
  formFeedback.textContent = msg;
  formFeedback.className = 'form-feedback ' + type;
  formFeedback.style.display = 'block';
}

function hideFeedback() {
  formFeedback.style.display = 'none';
}

// LocalStorage History Management
function getStoredRecords() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (err) {
    console.error('Failed to parse localStorage:', err);
    return [];
  }
}

function saveStoredRecords(records) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  } catch (err) {
    console.error('Failed to save to localStorage:', err);
  }
}

function loadRecords() {
  const records = getStoredRecords();
  recordCount.textContent = records.length;

  if (records.length === 0) {
    emptyHistoryText.style.display = 'block';
    historyTableWrapper.style.display = 'none';
    return;
  }

  emptyHistoryText.style.display = 'none';
  historyTableWrapper.style.display = 'block';
  historyTableBody.innerHTML = '';

  records.forEach((rec) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>#${rec.rollNo}</td>
      <td><strong>${escapeHtml(rec.name)}</strong></td>
      <td>${rec.total} / 500</td>
      <td>${rec.average.toFixed(2)}%</td>
      <td><span class="chip grade-${rec.grade.toLowerCase()}">Grade ${rec.grade}</span></td>
      <td><span class="status-pill ${rec.isPass ? 'pass' : 'fail'}">${rec.isPass ? 'PASS' : 'FAIL'}</span></td>
      <td>
        <div class="action-btn-cell">
          <button type="button" class="btn-icon" title="View Report" onclick="viewRecord('${rec.id}')">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
              <circle cx="12" cy="12" r="3"/>
            </svg>
          </button>
          <button type="button" class="btn-icon delete" title="Delete Record" onclick="deleteRecord('${rec.id}')">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="3 6 5 6 21 6"/>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
            </svg>
          </button>
        </div>
      </td>
    `;
    historyTableBody.appendChild(tr);
  });
}

function handleSaveRecord() {
  if (!currentReportData) return;

  const records = getStoredRecords();
  // Check if rollNo already exists, replace or append
  const existingIdx = records.findIndex(r => r.rollNo === currentReportData.rollNo);
  if (existingIdx !== -1) {
    records[existingIdx] = currentReportData;
  } else {
    records.unshift(currentReportData);
  }

  saveStoredRecords(records);
  loadRecords();

  const originalText = saveRecordBtn.innerHTML;
  saveRecordBtn.innerHTML = `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
    Saved!
  `;
  setTimeout(() => {
    saveRecordBtn.innerHTML = originalText;
  }, 1500);
}

// Window functions for record interaction
window.viewRecord = function(id) {
  const records = getStoredRecords();
  const found = records.find(r => r.id === id);
  if (found) {
    currentReportData = found;
    studentNameInput.value = found.name;
    rollNoInput.value = found.rollNo;
    SUBJECTS.forEach((sub, i) => {
      document.getElementById(sub.id).value = found.marks[i];
    });
    renderReportCard(found);
  }
};

window.deleteRecord = function(id) {
  let records = getStoredRecords();
  records = records.filter(r => r.id !== id);
  saveStoredRecords(records);
  loadRecords();
};

function clearAllRecords() {
  if (confirm('Are you sure you want to clear all saved student records?')) {
    localStorage.removeItem(STORAGE_KEY);
    loadRecords();
  }
}

// CSV Export
function exportToCsv() {
  const records = getStoredRecords();
  if (records.length === 0) {
    alert('No records available to export.');
    return;
  }

  let csv = 'Roll No,Student Name,Subject 1,Subject 2,Subject 3,Subject 4,Subject 5,Total,Average %,Grade,Status,Date\n';
  records.forEach(r => {
    const row = [
      r.rollNo,
      `"${r.name.replace(/"/g, '""')}"`,
      r.marks[0],
      r.marks[1],
      r.marks[2],
      r.marks[3],
      r.marks[4],
      r.total,
      r.average,
      r.grade,
      r.isPass ? 'PASS' : 'FAIL',
      `"${r.timestamp}"`
    ];
    csv += row.join(',') + '\n';
  });

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `student_grades_${new Date().toISOString().slice(0,10)}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}
