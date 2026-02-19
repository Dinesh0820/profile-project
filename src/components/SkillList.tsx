import { supabase } from "../lib/supabaseClient";
import type { Profile } from "../types";
import { useState } from "react";

interface Props {
  profile: Profile;
  setProfile: React.Dispatch<React.SetStateAction<Profile | null>>;
}

export default function SkillList({ profile, setProfile }: Props) {
  const [endorsements, setEndorsements] = useState(profile.endorsements);

  const endorseSkill = async (skill: string) => {
    const updated = { ...endorsements };
    updated[skill] = (updated[skill] || 0) + 1;

    const { error } = await supabase
      .from("profiles")
      .update({ endorsements: updated })
      .eq("id", profile.id);

    if (!error) {
      setEndorsements(updated);
      setProfile({ ...profile, endorsements: updated });
    }
  };

  return (
    <div>
      <h2 className="text-lg font-semibold text-center mb-4">Skills</h2>

      <div className="space-y-3">
        {profile.skills.map((skill) => (
          <div
            key={skill}
            className="flex justify-between items-center bg-gray-200 px-4 py-2 rounded-lg"
          >
            <span>{skill}</span>

            <button
              onClick={() => endorseSkill(skill)}
              className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-md transition"
            >
              👍 {endorsements[skill] || 0}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
