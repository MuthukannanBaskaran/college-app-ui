import { useContext } from "react";
import { RohitSharmaContext } from "./CricketerContext";

export default function RohitSharmaPersonalInfo() {
  const { personalDetails } = useContext(RohitSharmaContext);

  return (
    <div>
      <h1>Personal Profile</h1>
      {Object.entries(personalDetails).map(([key, value]) => {
        return (
          <div key={key}>
            <strong>{key.toUpperCase()}</strong>: {value}
          </div>
        );
      })}
    </div>
  );
}
