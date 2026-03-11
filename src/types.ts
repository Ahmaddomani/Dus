export type Page = 'home' | 'about' | 'projects' | 'impact' | 'volunteer' | 'donate' | 'verify' | 'issuance' | 'news' | 'contact' | 'admin';

export interface Certificate {
  id: string;
  holderName: string;
  type: string;
  issueDate: string;
  status: 'valid' | 'expired' | 'revoked';
}

export interface Project {
  id: number;
  title: string;
  desc: string;
  image: string;
}

export interface Stat {
  label: string;
  value: string;
  icon: any;
}
