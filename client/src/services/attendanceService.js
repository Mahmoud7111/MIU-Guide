/**
 * @fileoverview Attendance service for the MIU Student Portal.
 *
 * All data is mocked — no real API calls.
 * When a backend is introduced, swap the mock array for a fetch() call
 * and make the exported function async.
 *
 * Consumed by:
 *   AttendancePage, DashboardPage
 */

/** @type {Array<Object>} Attendance per course for the current semester. */
const MOCK_ATTENDANCE = [
  {
    id: 'cs301',
    code: 'CS301',
    name: 'Data Structures',
    attended: 26,
    total: 28,
    credits: 3,
    semester: 'S2026',
    room: 'HallA-204',
    duration: 90,
    instructor: 'Dr. Mariam El-Sayed',
    instructorPhone: '01012345678',
    lastGrade: 'A-',
    remainingSessions: 6,
  },
  {
    id: 'math241',
    code: 'MATH241',
    name: 'Linear Algebra',
    attended: 20,
    total: 26,
    credits: 3,
    semester: 'S2026',
    room: 'HallB-110',
    duration: 120,
    instructor: 'Dr. Omar Abdelrahman',
    instructorPhone: '01098765432',
    lastGrade: 'B',
    remainingSessions: 7,
  },
  {
    id: 'eng202',
    code: 'ENG202',
    name: 'Technical Writing',
    attended: 18,
    total: 24,
    credits: 2,
    semester: 'S2026',
    room: 'C305',
    duration: 60,
    instructor: 'Dr. Salma Hassanein',
    instructorPhone: '01122334455',
    lastGrade: 'B+',
    remainingSessions: 5,
  },
  {
    id: 'bio210',
    code: 'BIO210',
    name: 'Cell Biology',
    attended: 16,
    total: 25,
    credits: 4,
    semester: 'S2026',
    room: 'HallD-019',
    duration: 120,
    instructor: 'Dr. Nourhan Adel',
    instructorPhone: '01055566778',
    lastGrade: 'C+',
    remainingSessions: 8,
  },
  {
    id: 'chem201',
    code: 'CHEM201',
    name: 'Organic Chemistry',
    attended: 19,
    total: 30,
    credits: 4,
    semester: 'S2026',
    room: 'HallC-210',
    duration: 120,
    instructor: 'Dr. Hany Abdelaziz',
    instructorPhone: '01233445566',
    lastGrade: 'C',
    remainingSessions: 9,
  },
  {
    id: 'bus205',
    code: 'BUS205',
    name: 'Business Ethics',
    attended: 23,
    total: 27,
    credits: 3,
    semester: 'S2026',
    room: 'B101',
    duration: 75,
    instructor: 'Dr. Rania Mahmoud',
    instructorPhone: '01066778899',
    lastGrade: 'A',
    remainingSessions: 6,
  },
];

/**
 * Returns attendance records for every enrolled course.
 * @returns {Array<Object>}
 */
export const getAttendanceCourses = () => MOCK_ATTENDANCE;
