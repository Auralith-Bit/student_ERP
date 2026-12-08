import React from 'react';

import HomePage from './HomePage.jsx';

import TimetablePage from './academics/TimetablePage.jsx';
import HomeworkPage from './academics/HomeworkPage.jsx';
import AssignmentPage from './academics/AssignmentPage.jsx';
import SyllabusPage from './academics/SyllabusPage.jsx';
import OnlineClassPage from './academics/OnlineClassPage.jsx';
import TermSyllabusPage from './academics/TermSyllabusPage.jsx';
import LmsPage from './academics/LmsPage.jsx';
import RemarksPage from './academics/RemarksPage.jsx';
import ContinuationPage from './academics/ContinuationPage.jsx';

import AttendancePage from './attendance/AttendancePage.jsx';
import LeavePage from './attendance/LeavePage.jsx';

import ExamSchedulePage from './exams/ExamSchedulePage.jsx';
import AdmitCardPage from './exams/AdmitCardPage.jsx';
import ResultSummaryPage from './exams/ResultSummaryPage.jsx';
import MarksheetPage from './exams/MarksheetPage.jsx';
import AggregateResultPage from './exams/AggregateResultPage.jsx';
import AggregateMarksheetPage from './exams/AggregateMarksheetPage.jsx';
import OnlineExamPage from './exams/OnlineExamPage.jsx';

import FeesPage from './more/FeesPage.jsx';
import LibraryPage from './more/LibraryPage.jsx';
import RidePage from './more/RidePage.jsx';

import CalendarPage from './events/CalendarPage.jsx';
import HolidaysPage from './events/HolidaysPage.jsx';
import UpcomingEventsPage from './events/UpcomingEventsPage.jsx';
import PastEventsPage from './events/PastEventsPage.jsx';
import GalleryPage from './events/GalleryPage.jsx';

import AboutPage from './who/AboutPage.jsx';
import ExecutivesPage from './who/ExecutivesPage.jsx';
import NoticePage from './who/NoticePage.jsx';
import PreLoginPage from './who/PreLoginPage.jsx';

import AcademicProgramPage from './services/AcademicProgramPage.jsx';
import FacilitiesPage from './services/FacilitiesPage.jsx';
import AdmissionPage from './services/AdmissionPage.jsx';

import SettingsPage from './setup/SettingsPage.jsx';
import DateFormatPage from './setup/DateFormatPage.jsx';
import PasswordPage from './setup/PasswordPage.jsx';
import LogoutPage from './setup/LogoutPage.jsx';
import SwitchProfilePage from './setup/SwitchProfilePage.jsx';
import SwitchYearPage from './setup/SwitchYearPage.jsx';

import SocialPage from './social/SocialPage.jsx';

export const ROUTES = {
  'sp-home': HomePage,

  'sp-timetable': TimetablePage,
  'sp-homework': HomeworkPage,
  'sp-assignment': AssignmentPage,
  'sp-syllabus': SyllabusPage,
  'sp-online-class': OnlineClassPage,
  'sp-term-syllabus': TermSyllabusPage,
  'sp-lms': LmsPage,
  'sp-remarks': RemarksPage,
  'sp-continuation': ContinuationPage,

  'sp-attendance': AttendancePage,
  'sp-leave': LeavePage,

  'sp-exam-schedule': ExamSchedulePage,
  'sp-admit': AdmitCardPage,
  'sp-result-summary': ResultSummaryPage,
  'sp-marksheet': MarksheetPage,
  'sp-agg-result': AggregateResultPage,
  'sp-agg-marksheet': AggregateMarksheetPage,
  'sp-online-exam': OnlineExamPage,

  'sp-fees': FeesPage,
  'sp-library': LibraryPage,
  'sp-ride': RidePage,

  'sp-calendar': CalendarPage,
  'sp-holidays': HolidaysPage,
  'sp-upcoming': UpcomingEventsPage,
  'sp-past': PastEventsPage,
  'sp-gallery': GalleryPage,

  'sp-about': AboutPage,
  'sp-executives': ExecutivesPage,
  'sp-notice': NoticePage,
  'sp-prelogin': PreLoginPage,

  'sp-program': AcademicProgramPage,
  'sp-facilities': FacilitiesPage,
  'sp-admission': AdmissionPage,

  'sp-setting': SettingsPage,
  'sp-dateformat': DateFormatPage,
  'sp-password': PasswordPage,
  'sp-logout': LogoutPage,
  'sp-switch-profile': SwitchProfilePage,
  'sp-switch-year': SwitchYearPage,

  'sp-facebook': () => <SocialPage id="sp-facebook" />,
  'sp-instagram': () => <SocialPage id="sp-instagram" />,
  'sp-youtube': () => <SocialPage id="sp-youtube" />,
  'sp-twitter': () => <SocialPage id="sp-twitter" />,
};
