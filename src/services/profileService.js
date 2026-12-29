import { readJson, writeJson, newId } from "@/services/db";

export const profileService = {
  list(userId) {
    return readJson(userId, "profiles", []);
  },
  create(userId, data) {
    const profiles = readJson(userId, "profiles", []);
    const profile = {
      id: newId("prf"),
      name: data.name?.trim() || "New profile",
      relation: data.relation?.trim() || "Family",
      sex: data.sex || "female",
      age: Number(data.age) || 0,
      isDefault: profiles.length === 0,
      createdAt: new Date().toISOString(),
    };
    writeJson(userId, "profiles", [...profiles, profile]);
    return profile;
  },
  update(userId, id, patch) {
    const profiles = readJson(userId, "profiles", []).map((p) =>
      p.id === id ? { ...p, ...patch, age: patch.age != null ? Number(patch.age) : p.age } : p
    );
    writeJson(userId, "profiles", profiles);
    return profiles.find((p) => p.id === id);
  },
  remove(userId, id) {
    const profiles = readJson(userId, "profiles", []).filter((p) => p.id !== id);
    writeJson(userId, "profiles", profiles);
    // cascade: a profile owns its reports, readings and chats
    ["reports", "vitals", "chats"].forEach((name) => {
      const rows = readJson(userId, name, []).filter((r) => r.profileId !== id);
      writeJson(userId, name, rows);
    });
    return profiles;
  },
};