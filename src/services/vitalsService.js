import { readJson, writeJson, newId } from "@/services/db";

export const vitalsService = {
  list(userId, { profileId } = {}) {
    return readJson(userId, "vitals", [])
      .filter((v) => !profileId || v.profileId === profileId)
      .sort((a, b) => new Date(b.date) - new Date(a.date));
  },
  create(userId, reading) {
    const record = {
      id: newId("vit"),
      categoryId: "heart",
      source: "manual",
      ...reading,
      systolic: Number(reading.systolic),
      diastolic: Number(reading.diastolic),
      heartRate: Number(reading.heartRate),
    };
    writeJson(userId, "vitals", [record, ...readJson(userId, "vitals", [])]);
    return record;
  },
  remove(userId, id) {
    writeJson(userId, "vitals", readJson(userId, "vitals", []).filter((v) => v.id !== id));
  },
};