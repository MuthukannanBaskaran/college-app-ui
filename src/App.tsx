import { useState } from "react";
import "./App.css";
import Company from "@/components/company/company";
import companies from "@/data/companies.json";
import type { CompanyData } from "@/types/company";
import Counter from "@/components/useStateExample/Counter";
import Cart from "@/components/useStateExample/Cart";

function App() {
  const [selectedCompany, setSelectedCompany] = useState<CompanyData>();

  function CompanySelection(companyData: CompanyData) {
    setSelectedCompany(companyData);
  }

  return (
    <>
      <h1 className="appHeading">Welcome to React Web App</h1>
      {/* Counter */}
      <div className="divHide">
        <Counter />
      </div>
      {/* Company & Slogan */}
      <div className="divHide">
        <h2 className="appHeading">
          {selectedCompany?.company} {" - "} {selectedCompany?.slogan}
        </h2>
        <Company companies={companies} companySelection={CompanySelection} />
      </div>
      <div className="divShow">
        <Cart />
      </div>
    </>
  );
}

export default App;
