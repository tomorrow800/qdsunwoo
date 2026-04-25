import { ReactNode } from 'react';

export interface Product {
  id: string;
  name: string;
  category: 'Fe' | 'Pb' | 'Zn';
  description: string;
  image: string;
}

export interface ProductionProcess {
  id: string;
  title: string;
  description: string;
  image: string;
}

export interface InquiryForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface SiteContent {
  homeTitle: string;
  homeSlogan: string;
  japanOfficeAddress: string;
  japanOfficePhone: string;
  japanOfficeEmail: string;
}
