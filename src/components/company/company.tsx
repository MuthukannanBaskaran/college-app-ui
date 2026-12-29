import type { CompanyData, CompanyProps } from "@/types/company";
import "./company.css";

function ButtonClicked(value: CompanyData) {
  console.log(JSON.stringify(value));
}

export default function Company({ companies, companySelection }: CompanyProps) {
  return (
    <>
      <div className="divCompanies">
        {companies.map((value) => {
          return (
            <div key={value.id}>
              <div className="divCompanyData">
                <div className="divCompanyId">{value.id}.</div>
                <div className="divCompanyName">
                  {value.company?.trim() || "Company name not available"}
                </div>
                <div className="divCompanySlogan">
                  {value.slogan?.trim() || "Slogan not available"}
                </div>
                <div className="divButton">
                  <button
                    className="clickButton"
                    onClick={() => {
                      ButtonClicked(value);
                      companySelection(value);
                    }}
                  >
                    {value.company}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
