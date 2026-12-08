export const APP_NAV = [
  { id: 'sp-home', label: 'Home' },
  { id: 'academics', label: 'Academics', items: [
    { id: 'sp-timetable', label: 'Time Table' },
    { id: 'sp-homework', label: 'Homework' },
    { id: 'sp-assignment', label: 'Assignment' },
    { id: 'sp-syllabus', label: 'Syllabus Status' },
    { id: 'sp-online-class', label: 'Online Class' },
    { id: 'sp-term-syllabus', label: 'Term Syllabus' },
    { id: 'sp-lms', label: 'LMS' },
    { id: 'sp-remarks', label: 'My Remarks' },
    { id: 'sp-continuation', label: 'Continuation Form' },
  ]},
  { id: 'attendance', label: 'Attendance', items: [
    { id: 'sp-attendance', label: 'Attendance' },
    { id: 'sp-leave', label: 'Student Leave' },
  ]},
  { id: 'exams', label: 'Exams & Results', items: [
    { id: 'sp-exam-schedule', label: 'Exam Schedule' },
    { id: 'sp-admit', label: 'Admit Card' },
    { id: 'sp-result-summary', label: 'Result Summary' },
    { id: 'sp-marksheet', label: 'Mark Sheet' },
    { id: 'sp-agg-result', label: 'Aggregate Result Summary' },
    { id: 'sp-agg-marksheet', label: 'Aggregate MarkSheet' },
    { id: 'sp-online-exam', label: 'Online Exam' },
  ]},
  { id: 'more', label: 'More', items: [
    { id: 'sp-fees', label: 'Fee Details' },
    { id: 'sp-library', label: 'Library Book Status' },
    { id: 'sp-ride', label: 'Ride' },
  ]},
  { id: 'events', label: 'Events & Media', items: [
    { id: 'sp-calendar', label: 'Calendar' },
    { id: 'sp-holidays', label: 'Holidays' },
    { id: 'sp-upcoming', label: 'Upcoming Events' },
    { id: 'sp-past', label: 'Past Events' },
    { id: 'sp-gallery', label: 'Gallery' },
  ]},
  { id: 'who', label: 'Who We Are', items: [
    { id: 'sp-about', label: 'About Us' },
    { id: 'sp-executives', label: 'Executives' },
    { id: 'sp-notice', label: 'Notice Board' },
    { id: 'sp-prelogin', label: 'Pre Login' },
  ]},
  { id: 'service', label: 'Service & Facilities', items: [
    { id: 'sp-program', label: 'Academic Program' },
    { id: 'sp-facilities', label: 'Available Facilities' },
    { id: 'sp-admission', label: 'Admission Procedure' },
  ]},
  { id: 'setup', label: 'Setup', items: [
    { id: 'sp-setting', label: 'Setting' },
    { id: 'sp-dateformat', label: 'Date Format' },
    { id: 'sp-password', label: 'Change Password' },
    { id: 'sp-logout', label: 'Log Out' },
    { id: 'sp-switch-profile', label: 'Switch Profiles' },
    { id: 'sp-switch-year', label: 'Switch Year' },
  ]},
  { id: 'social', label: 'Social Media', items: [
    { id: 'sp-facebook', label: 'Facebook' },
    { id: 'sp-instagram', label: 'Instagram' },
    { id: 'sp-youtube', label: 'YouTube' },
    { id: 'sp-twitter', label: 'Twitter / X' },
  ]},
];

export const LABELS = {};
export const GROUPS = {};

APP_NAV.forEach(group => {
  if (group.items) {
    group.items.forEach(item => {
      LABELS[item.id] = item.label;
      GROUPS[item.id] = group.label;
      (item.children || []).forEach(child => {
        LABELS[child.id] = child.label;
        GROUPS[child.id] = group.label;
      });
    });
  } else {
    LABELS[group.id] = group.label;
    GROUPS[group.id] = 'Student Portal';
  }
});

export function containsView(view){
  return APP_NAV.some(group =>
    group.id === view ||
    (group.items || []).some(item =>
      item.id === view || (item.children || []).some(child => child.id === view)
    )
  );
}
