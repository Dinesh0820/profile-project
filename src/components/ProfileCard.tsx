import type { Profile } from "../types";
import SkillList from "./SkillList";
import DarkModeToggle from "./DarkModeToggle";

interface Props {
  profile: Profile;
  setProfile: React.Dispatch<React.SetStateAction<Profile | null>>;
}

export default function ProfileCard({ profile, setProfile }: Props) {
  return (
    <div
      className={`w-full max-w-md p-8 rounded-2xl shadow-xl transition-all duration-500 ${
        profile.theme === "dark" ? "bg-gray-800" : "bg-white"
      }`}
    >
      <div className="flex justify-center">
        <img
          src={profile.profile_picture}
          className="w-28 h-28 rounded-full shadow-md"
        />
      </div>

      <h1 className="text-2xl font-bold text-center mt-4">{profile.name}</h1>

      <p className="text-center mt-2 text-gray-500">{profile.bio}</p>

      <div className="mt-6">
        <SkillList profile={profile} setProfile={setProfile} />
      </div>

      <div className="mt-6 flex justify-center">
        <DarkModeToggle profile={profile} setProfile={setProfile} />
      </div>
    </div>
  );
}
