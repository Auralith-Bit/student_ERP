import { PROFILES, STUDENT_DATA as D, ACADEMIC_YEARS } from '../data/index.js';
import { go } from './router.js';
import { toast } from './util.js';

let profileId = PROFILES[0].id;
let settings = { push: true, email: true, dark: false };
let dateFormat = 'BS';
let academicYear = ACADEMIC_YEARS[0];
let leaveRequests = D.leaveRequests;

export const getProfile = () => PROFILES.find(p => p.id === profileId) || PROFILES[0];

export const getSettings = () => settings;

export const getDateFormat = () => dateFormat;

export const getAcademicYear = () => academicYear;

export const getLeaveRequests = () => leaveRequests;

export function setDateFormat(value){
  dateFormat = value;
}

export function setAcademicYear(value){
  academicYear = value;
}

export function updateSetting(key, value){
  settings = { ...settings, [key]: value };
}

export const refresh = () => {
  if (typeof window !== 'undefined' && window.currentView) go(window.currentView);
};

export function switchProfile(id){
  profileId = id;
  toast(`Switched to ${getProfile().name}`);
  refresh();
}

export function applyLeave(entry){
  leaveRequests = [entry, ...leaveRequests];
  toast('Leave request submitted.');
  refresh();
}
