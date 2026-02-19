import { supabase } from "../lib/supabaseClient";
import type { Profile } from "../types";

interface Props {
  profile: Profile;
  setProfile: React.Dispatch<React.SetStateAction<Profile | null>>;
}

export default function DarkModeToggle({ profile, setProfile }: Props) {
  const toggleTheme = async () => {
    const newTheme = profile.theme === "light" ? "dark" : "light";

    const { error } = await supabase
      .from("profiles")
      .update({ theme: newTheme })
      .eq("id", profile.id);

    if (!error) {
      setProfile({ ...profile, theme: newTheme });
    }
  };

  return (
    <button
      onClick={toggleTheme}
      className="bg-black text-white px-4 py-2 rounded-md hover:bg-gray-700 transition"
    >
      Toggle Dark Mode
    </button>
  );
}
