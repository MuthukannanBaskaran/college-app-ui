import { useContext } from "react";
import { RohitSharmaContext } from "./CricketerContext";

export default function RohitSharmaCricketProfile() {
  const { cricketProfile } = useContext(RohitSharmaContext);

  return (
    <div>
      <h1>Cricket Profile</h1>
      {Object.entries(cricketProfile).map(([key, value]) => {
        return (
          <div key={key}>
            <strong>{key.toUpperCase()}</strong>: {value}
          </div>
        );
      })}
    </div>
  );
}
