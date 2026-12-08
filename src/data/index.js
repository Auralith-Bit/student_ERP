/* ============================= STUDENT PORTAL DATA ============================= */

// Logged-in guardian may have more than one child (the "Sibling" switcher in the screenshots)
export const PROFILES = [
  {
    id: 'S.917',
    name: 'Anshika Tripathi',
    cls: 'Eight',
    sec: 'Gandaki',
    roll: 12,
    dob: '2071-02-14',
    attendance: 93,
    house: 'Blue House',
    guardian: 'Rakesh Tripathi',
  },
  {
    id: 'S.918',
    name: 'Aarav Tripathi',
    cls: 'Five',
    sec: 'Lumbini',
    roll: 6,
    dob: '2074-07-02',
    attendance: 97,
    house: 'Green House',
    guardian: 'Rakesh Tripathi',
  },
];

export const STUDENT_DATA = {
  timetable: {
    Mon: [['9:00', 'English'], ['9:45', 'Mathematics'], ['10:30', 'Science'], ['11:30', 'Social Studies'], ['12:15', 'Nepali']],
    Tue: [['9:00', 'Mathematics'], ['9:45', 'Science'], ['10:30', 'English'], ['11:30', 'Computer'], ['12:15', 'Health & PE']],
    Wed: [['9:00', 'Science'], ['9:45', 'English'], ['10:30', 'Mathematics'], ['11:30', 'Nepali'], ['12:15', 'Art']],
    Thu: [['9:00', 'Social Studies'], ['9:45', 'Mathematics'], ['10:30', 'Science'], ['11:30', 'English'], ['12:15', 'Moral Education']],
    Fri: [['9:00', 'Computer'], ['9:45', 'Nepali'], ['10:30', 'Mathematics'], ['11:30', 'Science'], ['12:15', 'Library']],
  },
  homework: [
    { subject: 'Mathematics', title: 'Factorize — Algebra worksheet', assigned: '2083-04-08', due: '2083-04-12', status: 'Pending' },
    { subject: 'Science', title: 'Diagram: The Water Cycle', assigned: '2083-04-07', due: '2083-04-10', status: 'Submitted' },
    { subject: 'English', title: 'Essay — My Favourite Season', assigned: '2083-04-05', due: '2083-04-09', status: 'Submitted' },
    { subject: 'Social Studies', title: 'Map of Federal Nepal', assigned: '2083-04-11', due: '2083-04-18', status: 'Pending' },
  ],
  assignments: [
    { subject: 'Science', title: 'Model of a Volcano', due: '2083-04-20', weight: '10%', status: 'Pending' },
    { subject: 'Social Studies', title: 'Map of Federal Nepal', due: '2083-04-22', weight: '8%', status: 'Pending' },
  ],
  syllabus: [
    { subject: 'Mathematics', done: 64 },
    { subject: 'Science', done: 78 },
    { subject: 'English', done: 45 },
    { subject: 'Social Studies', done: 52 },
    { subject: 'Nepali', done: 60 },
  ],
  onlineClasses: [
    { subject: 'Compulsory Maths', time: 'Today · 3:00 PM', link: 'meet.school/algebra8', status: 'Upcoming' },
    { subject: 'Science', time: 'Today · 4:00 PM', link: 'meet.school/sci8', status: 'Upcoming' },
    { subject: 'English', time: 'Yesterday · 2:00 PM', link: 'meet.school/eng8', status: 'Completed' },
  ],
  termSyllabus: [
    { subject: 'Mathematics', term: 'First Term', chapters: 'Ch 1 – 6: Number systems, Algebra basics' },
    { subject: 'Science', term: 'First Term', chapters: 'Ch 1 – 5: Matter, Cells, Force & Motion' },
    { subject: 'English', term: 'First Term', chapters: 'Unit 1 – 4: Grammar, Comprehension, Composition' },
  ],
  lms: [
    { title: 'Chapter 6 — Algebraic Expressions.pdf', subject: 'Mathematics', type: 'PDF', size: '2.4 MB' },
    { title: 'Photosynthesis — animated notes.mp4', subject: 'Science', type: 'Video', size: '48 MB' },
    { title: 'Grammar worksheet — Tenses.docx', subject: 'English', type: 'DOC', size: '340 KB' },
  ],
  remarks: [
    { type: 'Merits', point: 'Excellent quiz score', note: 'Excellent participation in the science quiz.', date: '2083-04-06' },
    { type: 'Merits', point: 'Outstanding attendance', note: 'Perfect attendance this month.', date: '2083-03-28' },
    { type: 'Others', point: 'Needs improvement', note: 'Encourage more class participation.', date: '2083-03-10' },
  ],
  continuationForm: {
    status: 'Submitted',
    submittedOn: '2083-03-01',
    nextYearClass: 'Nine',
    note: 'Continuation for the upcoming academic year has been confirmed by the guardian.',
  },
  attendanceLog: [
    { date: '2083-04-12', status: 'Present', in: '09:58 AM', out: '04:05 PM' },
    { date: '2083-04-11', status: 'Present', in: '10:04 AM', out: '04:02 PM' },
    { date: '2083-04-10', status: 'Absent', in: '—', out: '—' },
    { date: '2083-04-09', status: 'Present', in: '09:50 AM', out: '04:00 PM' },
    { date: '2083-04-08', status: 'Late', in: '10:20 AM', out: '04:02 PM' },
  ],
  leaveRequests: [
    { from: '2083-04-10', to: '2083-04-11', reason: 'Fever, resting at home', status: 'Approved' },
    { from: '2083-03-20', to: '2083-03-20', reason: 'Family function', status: 'Approved' },
  ],
  examSchedule: [
    { exam: 'First Terminal', subject: 'Mathematics', date: '2083-05-02', time: '10:00 – 12:00' },
    { exam: 'First Terminal', subject: 'Science', date: '2083-05-04', time: '10:00 – 12:00' },
    { exam: 'First Terminal', subject: 'English', date: '2083-05-06', time: '10:00 – 12:00' },
    { exam: 'First Terminal', subject: 'Social Studies', date: '2083-05-08', time: '10:00 – 12:00' },
  ],
  admitCard: {
    exam: 'First Terminal Examination, 2083',
    centre: 'Main Campus, Room 12',
    validId: 'S.917',
    seat: 'C-24',
  },
  resultSummary: { exam: 'Final Terminal 2082', avg: 78.4, rank: 6, outOf: 42, gpa: 3.4, result: 'Pass' },
  markSheet: [
    { subject: 'Mathematics', theory: 72, practical: 18, total: 90, grade: 'A' },
    { subject: 'Science', theory: 68, practical: 17, total: 85, grade: 'A' },
    { subject: 'English', theory: 61, practical: 15, total: 76, grade: 'B+' },
    { subject: 'Social Studies', theory: 58, practical: 16, total: 74, grade: 'B+' },
    { subject: 'Nepali', theory: 64, practical: 17, total: 81, grade: 'A' },
  ],
  aggregateResultSummary: [
    { term: 'First Terminal 2082', avg: 74.2, gpa: 3.2, result: 'Pass' },
    { term: 'Second Terminal 2082', avg: 76.8, gpa: 3.3, result: 'Pass' },
    { term: 'Final Terminal 2082', avg: 78.4, gpa: 3.4, result: 'Pass' },
  ],
  onlineExam: [
    { title: 'Science Unit Test — Ch 4', date: '2083-04-14', duration: '30 min', status: 'Upcoming' },
    { title: 'Mathematics Quiz — Algebra', date: '2083-04-02', duration: '20 min', status: 'Completed', score: '18/20' },
  ],
  feeDetails: {
    tuition: 4500, transport: 900, exam: 500, misc: 700,
    paid: 18500, due: 4500, last: '2083-04-02',
    history: [
      { date: '2083-04-02', amount: 6000, mode: 'Online' },
      { date: '2083-03-05', amount: 6000, mode: 'Bank Deposit' },
      { date: '2083-02-04', amount: 6500, mode: 'Online' },
    ],
  },
  library: [
    { book: 'Physics for Grade 8', issued: '2083-03-20', due: '2083-04-20', status: 'Issued' },
    { book: 'Nepali Sahitya Sangraha', issued: '2083-02-01', due: '2083-03-01', status: 'Returned' },
  ],
  ride: { route: 'Route 2 — Sinapa Line', driver: 'Ram Bahadur', vehicle: 'BA 2 KHA 4521', pickup: '7:20 AM', drop: '4:15 PM', contact: '98450xxxxx' },
  holidays: [
    { name: 'Constitution Day', date: '2083-04-03' },
    { name: 'Local Election Holiday', date: '2083-04-18' },
    { name: 'Dashain Vacation', date: '2083-06-20 – 2083-07-05' },
  ],
  events: {
    upcoming: [
      { title: 'Annual Sports Week', date: '2083-04-18 – 2083-04-22' },
      { title: 'Science Exhibition', date: '2083-04-30' },
    ],
    past: [
      { title: "Teachers' Day Celebration", date: '2083-03-15' },
      { title: 'Inter-school Debate', date: '2083-02-20' },
    ],
  },
  gallery: [
    { t: 'Sports Week 2082', c: '#1B4F9C' }, { t: 'Science Fair', c: '#12967F' },
    { t: 'Cultural Program', c: '#6C5CE7' }, { t: 'Graduation Day', c: '#C9822A' },
    { t: 'Field Visit', c: '#E5484D' }, { t: 'Independence Rally', c: '#3E7BFA' },
  ],
  notices: [
    { title: 'Sports Week registration open', date: '2083-04-15', type: 'Event' },
    { title: 'Parent-teacher meeting scheduled', date: '2083-04-09', type: 'Notice' },
    { title: 'First terminal routine published', date: '2083-04-05', type: 'Exam' },
  ],
  executives: [
    { name: 'Ram Prasad Sharma', role: 'Chairperson, School Board' },
    { name: 'Sujata Neupane', role: 'Principal' },
    { name: 'Bikash Oli', role: 'Vice Principal' },
  ],
  facilities: ['Science & Computer Labs', 'Library & Reading Room', 'Indoor Sports Hall', 'School Transport', 'Health & Counselling Room', 'Smart Classrooms'],
  programs: ['Playgroup – Kindergarten', 'Grade 1 – 5 (Primary)', 'Grade 6 – 8 (Lower Secondary)', 'Grade 9 – 10 (Secondary, SEE Board)'],
  admissionSteps: [
    'Fill the online enquiry form',
    'Submit previous school records & documents',
    'Attend the entrance interaction',
    'Pay the admission fee to confirm the seat',
  ],
  about: 'A community-rooted school focused on holistic growth — balancing academics, arts, sports and values in a safe, modern campus.',
};

/* ============================= NAV CONFIG (matches the app screenshots) ============================= */
export const STUDENT_NAV = [
  { id: 'academics', label: 'Academics', items: [
    { id: 'acad-timetable', label: 'Time Table', icon: 'grid' },
    { id: 'acad-homework', label: 'Homework', icon: 'home' },
    { id: 'acad-assignment', label: 'Assignment', icon: 'clipboard' },
    { id: 'acad-syllabus', label: 'Syllabus Status', icon: 'cast' },
    { id: 'acad-online-class', label: 'Online Class', icon: 'cast' },
    { id: 'acad-term-syllabus', label: 'Term Syllabus', icon: 'list' },
    { id: 'acad-lms', label: 'LMS', icon: 'layers' },
    { id: 'acad-my-remarks', label: 'My Remarks', icon: 'edit' },
    { id: 'acad-continuation', label: 'Continuation Form', icon: 'form' },
  ]},
  { id: 'attendance', label: 'Attendance', items: [
    { id: 'att-attendance', label: 'Attendance', icon: 'userCheck' },
    { id: 'att-leave', label: 'Student Leave', icon: 'calendarX' },
  ]},
  { id: 'exams', label: 'Exams & Results', items: [
    { id: 'exam-schedule', label: 'Exam Schedule', icon: 'calendar2' },
    { id: 'exam-admit', label: 'Admit Card', icon: 'idCard' },
    { id: 'exam-result-summary', label: 'Result Summary', icon: 'fileChart' },
    { id: 'exam-marksheet', label: 'Mark Sheet', icon: 'marksheet' },
    { id: 'exam-agg-result', label: 'Aggregate Result Summary', icon: 'barChart' },
    { id: 'exam-agg-marksheet', label: 'Aggregate MarkSheet', icon: 'bookOpen' },
    { id: 'exam-online', label: 'Online Exam', icon: 'monitor' },
  ]},
  { id: 'more', label: 'More', items: [
    { id: 'more-fees', label: 'Fee Details', icon: 'list' },
    { id: 'more-library', label: 'Library Book Status', icon: 'bookOpen' },
    { id: 'more-ride', label: 'Ride', icon: 'bus' },
  ]},
  { id: 'events', label: 'Events & Media', items: [
    { id: 'ev-calendar', label: 'Calendar', icon: 'calendar2' },
    { id: 'ev-holidays', label: 'Holidays', icon: 'umbrella' },
    { id: 'ev-upcoming', label: 'Upcoming Events', icon: 'calendarPlus' },
    { id: 'ev-past', label: 'Past Events', icon: 'calendarClock' },
    { id: 'ev-gallery', label: 'Gallery', icon: 'image' },
  ]},
  { id: 'who', label: 'Who We Are', items: [
    { id: 'who-about', label: 'About Us', icon: 'info' },
    { id: 'who-executives', label: 'Executives', icon: 'sitemap' },
    { id: 'who-notice', label: 'Notice Board', icon: 'alert' },
    { id: 'who-prelogin', label: 'Pre Login', icon: 'login' },
  ]},
  { id: 'service', label: 'Services & Facilities', items: [
    { id: 'svc-program', label: 'Academic Program', icon: 'graduationCap' },
    { id: 'svc-facilities', label: 'Available Facilities', icon: 'building' },
    { id: 'svc-admission', label: 'Admission Procedure', icon: 'userCheck' },
  ]},
  { id: 'setup', label: 'Setup', items: [
    { id: 'setup-setting', label: 'Setting', icon: 'settings' },
    { id: 'setup-dateformat', label: 'Date Format', icon: 'calendarEdit' },
    { id: 'setup-password', label: 'Change Password', icon: 'lock' },
    { id: 'setup-logout', label: 'Log Out', icon: 'logout' },
    { id: 'setup-switch-profile', label: 'Switch Profiles', icon: 'users' },
    { id: 'setup-switch-year', label: 'Switch Year', icon: 'repeat' },
  ]},
  { id: 'social', label: 'Social Media', items: [
    { id: 'social-facebook', label: 'Facebook', icon: 'facebook' },
    { id: 'social-instagram', label: 'Instagram', icon: 'instagram' },
    { id: 'social-youtube', label: 'YouTube', icon: 'youtube' },
    { id: 'social-twitter', label: 'Twitter / X', icon: 'twitter' },
  ]},
];

export const SOCIAL_LINKS = {
  'social-facebook': 'https://facebook.com',
  'social-instagram': 'https://instagram.com',
  'social-youtube': 'https://youtube.com',
  'social-twitter': 'https://twitter.com',
};

export const ACADEMIC_YEARS = ['2083 B.S.', '2082 B.S.', '2081 B.S.'];

export const STUDENT_LABELS = {};
STUDENT_NAV.forEach(section => section.items.forEach(item => { STUDENT_LABELS[item.id] = item.label; }));

export const FAVORITES_DEFAULT = ['acad-timetable', 'att-attendance', 'exam-schedule', 'more-fees'];
