export type BoardRoleKey =
  | 'president'
  | 'vice_president'
  | 'treasurer'
  | 'pr'
  | 'activity_planner'
  | 'board_member'
  | 'deputy_board_member';

export interface BoardMember {
  initials: string;
  name: string;
  roleKey: BoardRoleKey;
  study_no: string;
  study_en: string;
  tier: 'executive' | 'member';
  accent?: string;
}

export const boardMembers: BoardMember[] = [
  {
    initials: 'HT',
    name: 'Hisham Tawaf',
    roleKey: 'president',
    study_no: 'Realfagskurs',
    study_en: 'Science Course',
    tier: 'executive',
    accent: '#0d3d2a',
  },
  {
    initials: 'SH',
    name: 'Samir Hussain',
    roleKey: 'vice_president',
    study_no: 'Bachelor i datateknologi',
    study_en: 'Bachelor in Computer Engineering',
    tier: 'executive',
    accent: '#1a5c45',
  },
  {
    initials: 'AK',
    name: 'Altin Krasniqi',
    roleKey: 'treasurer',
    study_no: 'Bachelor i datateknologi',
    study_en: 'Bachelor in Computer Engineering',
    tier: 'executive',
    accent: '#f5c842',
  },
  {
    initials: 'KN',
    name: 'Khadija Nur',
    roleKey: 'pr',
    study_no: 'Master i grunnskolelærerutdanning',
    study_en: 'Master in Primary School Teacher Education',
    tier: 'member',
    accent: '#236b58',
  },
  {
    initials: 'NI',
    name: 'Nadira Ismail',
    roleKey: 'pr',
    study_no: 'Realfagskurs',
    study_en: 'Science Course',
    tier: 'member',
    accent: '#2e7563',
  },
  {
    initials: 'OK',
    name: 'Osman Khalid',
    roleKey: 'activity_planner',
    study_no: 'Bachelor i informatikk',
    study_en: 'Bachelor in Computer Science',
    tier: 'member',
    accent: '#1d5e66',
  },
  {
    initials: 'JC',
    name: 'Junaid Choudhry',
    roleKey: 'board_member',
    study_no: 'Bachelor i økonomi og administrasjon',
    study_en: 'Bachelor in Business Administration',
    tier: 'member',
    accent: '#346652',
  },
  {
    initials: 'RA',
    name: 'Rayan Ali',
    roleKey: 'deputy_board_member',
    study_no: 'Sosiologi',
    study_en: 'Sociology',
    tier: 'member',
    accent: '#3b6e5c',
  },
];
