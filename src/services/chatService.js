import { readJson, writeJson, newId } from "@/services/db";
import { demoReply } from "@/data/demoFixtures";

export const chatService = {
  threads(userId, { profileId, categoryId } = {}) {
    return readJson(userId, "chats", [])
      .filter((c) => (!profileId || c.profileId === profileId) && (!categoryId || c.categoryId === categoryId))
      .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
  },
  createThread(userId, { profileId, categoryId, greeting }) {
    const thread = {
      id: newId("cht"),
      profileId,
      categoryId,
      title: "New conversation",
      updatedAt: new Date().toISOString(),
      messages: greeting
        ? [{ id: newId("msg"), role: "assistant", text: greeting, at: new Date().toISOString() }]
        : [],
    };
    writeJson(userId, "chats", [thread, ...readJson(userId, "chats", [])]);
    return thread;
  },
  append(userId, threadId, message) {
    const threads = readJson(userId, "chats", []);
    const thread = threads.find((t) => t.id === threadId);
    if (!thread) return null;
    thread.messages = [...thread.messages, message];
    thread.updatedAt = message.at;
    if (thread.title === "New conversation" && message.role === "user") {
      thread.title = message.text.slice(0, 48);
    }
    writeJson(userId, "chats", threads);
    return thread;
  },
  reply(categoryId, text, lang) {
    return demoReply(categoryId, text, lang);
  },
  remove(userId, threadId) {
    writeJson(userId, "chats", readJson(userId, "chats", []).filter((t) => t.id !== threadId));
  },
};