import { useState } from "react";
import "./App.css";
import Company from "./components/company/company";
import companies from "./data/companies.json";
import type { CompanyData } from "./types/company";

function App() {
  const [selectedCompany, setSelectedCompany] = useState<CompanyData>();

  function CompanySelection(companyData: CompanyData) {
    setSelectedCompany(companyData);
  }

  return (
    <>
      <h1 className="appHeading">Welcome to College Web App</h1>
      <h2 className="appHeading">
        {selectedCompany ? (
          <>
            {selectedCompany?.company ?? "No Company"} {" - "}{" "}
            {selectedCompany?.slogan ?? "No Slogan"}
          </>
        ) : (
          "No data"
        )}
      </h2>
      <Company companies={companies} companySelection={CompanySelection} />
    </>
  );
}

export default App;
