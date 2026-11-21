export interface Certification {
  id: string;
  name: string;
  detail: string;
}

export const certifications: Certification[] = [
  {
    id: 'iso22000',
    name: 'ISO 22000',
    detail: 'ISO 22000 Food Safety Management System',
  },
  {
    id: 'kerala-agro',
    name: 'Kerala Agro',
    detail: 'Kerala Agro Certification',
  },
  {
    id: 'fssai',
    name: 'FSSAI',
    detail: 'FSSAI License Number: 11324013000249',
  },
  {
    id: 'vegan',
    name: 'Vegan',
    detail: 'Certified Vegan Product',
  },
];
