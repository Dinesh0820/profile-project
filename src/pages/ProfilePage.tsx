import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";

interface Profile {
  id: number;
  name: string;
  bio: string;
  profile_picture: string;
  skills: string[];
  endorsements: Record<string, number>;
  linkedin?: string;
  github?: string;
  twitter?: string;
  theme?: "light" | "dark";
}

export default function ProfilePage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .single();

    if (!error && data) {
      setProfile({
        ...data,
        theme: data.theme || "light",
      });
    }
  };

  const toggleDarkMode = async () => {
    if (!profile) return;

    const newTheme = profile.theme === "dark" ? "light" : "dark";

    setProfile({ ...profile, theme: newTheme });

    await supabase
      .from("profiles")
      .update({ theme: newTheme })
      .eq("id", profile.id);
  };

  const handleEndorse = async (skill: string) => {
    if (!profile) return;

    const updated = {
      ...profile.endorsements,
      [skill]: (profile.endorsements?.[skill] || 0) + 1,
    };

    setProfile({ ...profile, endorsements: updated });

    await supabase
      .from("profiles")
      .update({ endorsements: updated })
      .eq("id", profile.id);
  };

  const saveProfile = async () => {
    if (!profile) return;

    const { error } = await supabase
      .from("profiles")
      .update({
        name: profile.name,
        bio: profile.bio,
        linkedin: profile.linkedin,
        github: profile.github,
        twitter: profile.twitter,
      })
      .eq("id", profile.id);

    if (!error) {
      setIsEditing(false);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!profile || !e.target.files) return;

    const file = e.target.files[0];
    const fileName = `${profile.id}-${Date.now()}`;

    const { error } = await supabase.storage
      .from("avatars")
      .upload(fileName, file);

    if (!error) {
      const { data } = supabase.storage.from("avatars").getPublicUrl(fileName);

      const publicUrl = data.publicUrl;

      setProfile({ ...profile, profile_picture: publicUrl });

      await supabase
        .from("profiles")
        .update({ profile_picture: publicUrl })
        .eq("id", profile.id);
    }
  };

  if (!profile) {
    return (
      <div className="h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <div
      className={`h-screen w-screen flex items-center justify-center transition-all duration-300 ${
        profile.theme === "dark"
          ? "bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white"
          : "bg-gray-100 text-black"
      }`}
    >
      <div
        className={`w-full max-w-md p-8 rounded-2xl shadow-2xl transition-all duration-300 ${
          profile.theme === "dark" ? "bg-gray-800" : "bg-white"
        }`}
      >
        <div className="flex flex-col items-center">
          {/* Profile Picture */}
          <div className="relative mb-4">
            <img
              src={profile.profile_picture}
              alt="Profile"
              className="w-28 h-28 rounded-full object-cover shadow-md"
            />

            {isEditing && (
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="mt-3 text-sm"
              />
            )}
          </div>

          {/* Name & Bio */}
          {isEditing ? (
            <>
              <input
                value={profile.name}
                onChange={(e) =>
                  setProfile({ ...profile, name: e.target.value })
                }
                className="w-full px-3 py-2 mb-3 rounded-lg text-black"
              />

              <textarea
                value={profile.bio}
                onChange={(e) =>
                  setProfile({ ...profile, bio: e.target.value })
                }
                className="w-full px-3 py-2 mb-4 rounded-lg text-black"
              />
            </>
          ) : (
            <>
              <h1 className="text-2xl font-bold mb-2">{profile.name}</h1>

              <p className="text-center text-sm opacity-80 mb-6">
                {profile.bio}
              </p>
            </>
          )}

          {/* Skills */}
          <h2 className="text-lg font-semibold mb-4">Skills</h2>

          <div className="w-full space-y-3">
            {profile.skills.map((skill, index) => (
              <div
                key={index}
                className={`flex justify-between items-center px-4 py-3 rounded-xl shadow ${
                  profile.theme === "dark"
                    ? "bg-gray-700 text-white"
                    : "bg-gray-100 text-black"
                }`}
              >
                <span>{skill}</span>

                <button
                  onClick={() => handleEndorse(skill)}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-lg transition"
                >
                  👍 {profile.endorsements?.[skill] || 0}
                </button>
              </div>
            ))}
          </div>

          {/* Social Links */}
          <h2 className="text-lg font-semibold mt-6 mb-3">Social Links</h2>

          {isEditing ? (
            <div className="space-y-3 w-full">
              <input
                placeholder="LinkedIn URL"
                value={profile.linkedin || ""}
                onChange={(e) =>
                  setProfile({ ...profile, linkedin: e.target.value })
                }
                className="w-full px-3 py-2 rounded-lg text-black"
              />

              <input
                placeholder="GitHub URL"
                value={profile.github || ""}
                onChange={(e) =>
                  setProfile({ ...profile, github: e.target.value })
                }
                className="w-full px-3 py-2 rounded-lg text-black"
              />

              <input
                placeholder="Twitter URL"
                value={profile.twitter || ""}
                onChange={(e) =>
                  setProfile({ ...profile, twitter: e.target.value })
                }
                className="w-full px-3 py-2 rounded-lg text-black"
              />
            </div>
          ) : (
            <div className="flex gap-4 flex-wrap justify-center">
              {profile.linkedin && (
                <a
                  href={profile.linkedin}
                  target="_blank"
                  className="text-blue-500 hover:underline"
                >
                  LinkedIn
                </a>
              )}

              {profile.github && (
                <a
                  href={profile.github}
                  target="_blank"
                  className="text-gray-500 hover:underline"
                >
                  GitHub
                </a>
              )}

              {profile.twitter && (
                <a
                  href={profile.twitter}
                  target="_blank"
                  className="text-sky-500 hover:underline"
                >
                  Twitter
                </a>
              )}
            </div>
          )}

          {/* Buttons */}
          <div className="flex gap-4 mt-6">
            {isEditing ? (
              <button
                onClick={saveProfile}
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:opacity-80 transition"
              >
                Save
              </button>
            ) : (
              <button
                onClick={() => setIsEditing(true)}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:opacity-80 transition"
              >
                Edit Profile
              </button>
            )}

            <button
              onClick={toggleDarkMode}
              className="bg-black text-white px-4 py-2 rounded-lg hover:opacity-80 transition"
            >
              Toggle Theme
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
