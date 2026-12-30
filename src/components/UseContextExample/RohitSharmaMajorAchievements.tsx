import { useContext } from "react";
import { RohitSharmaContext } from "./CricketerContext";

export default function RohitSharmaMajorAchievements() {
  const { majorAchievements } = useContext(RohitSharmaContext);

  return (
    <div>
      <h1>Major Achievements Profile</h1>
      {Object.entries(majorAchievements).map(([key, value]) => {
        return (
          <div key={key}>
            <strong>{key.toUpperCase()}</strong>: {value}
          </div>
        );
      })}
    </div>
  );
}
