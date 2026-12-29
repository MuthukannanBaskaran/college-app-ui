export interface CompanyData {
  id: number;
  company?: string;
  slogan?: string;
}

export interface CompanyProps {
  companies: CompanyData[];
  companySelection: (companyData: CompanyData) => void;
}
