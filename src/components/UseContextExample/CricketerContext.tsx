import rohitsharmaData from "@/data/rohitSharma.json";
import { createContext } from "react";
import RohitSharmaPersonalInfo from "./RohitSharmaPersonalInfo";
import RohitSharmaCricketProfile from "./RohitSharmaCricketProfile";
import RohitSharmaMajorAchievements from "./RohitSharmaMajorAchievements";

export const RohitSharmaContext = createContext(rohitsharmaData);

export default function CricketerContext() {
  return (
    <>
      <RohitSharmaContext.Provider value={rohitsharmaData}>
        <RohitSharmaPersonalInfo />
        <RohitSharmaCricketProfile />
        <RohitSharmaMajorAchievements />
      </RohitSharmaContext.Provider>
    </>
  );
}
