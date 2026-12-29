import { __toESM } from "../_runtime.mjs";
import { GREETINGS, demoReply, getCategory, useApp } from "./AppContext-BfO6SANY.mjs";
import { newId, readJson, writeJson } from "./preferencesService-BpiRuIr2.mjs";
import { formatTime } from "./format-p9NLYasY.mjs";
import { ConfirmDialog } from "./ConfirmDialog-wAtrP8ot.mjs";
import { cn } from "./authReturnTo-CCwKSlWW.mjs";
import { Disclaimer } from "./Disclaimer-C8-jyqfV.mjs";
import { Route$3 } from "./router-BcXKflYU.mjs";
import { require_react } from "../_libs/react+react-dom.mjs";
import { require_jsx_runtime } from "../_libs/react.mjs";
import { LoaderCircle } from "../_libs/lucide-react21.mjs";
import { MessageSquarePlus, Send } from "../_libs/lucide-react25.mjs";
import { Sparkles } from "../_libs/lucide-react32.mjs";
import { Trash2 } from "../_libs/lucide-react34.mjs";
// node_modules/.nitro/vite/services/ssr/assets/category._categoryId.assistant-B4cujHzI.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var chatService = {
	threads(userId, { profileId, categoryId } = {}) {
		return readJson(userId, "chats", []).filter((c) => (!profileId || c.profileId === profileId) && (!categoryId || c.categoryId === categoryId)).sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
	},
	createThread(userId, { profileId, categoryId, greeting }) {
		const thread = {
			id: newId("cht"),
			profileId,
			categoryId,
			title: "New conversation",
			updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
			messages: greeting ? [{
				id: newId("msg"),
				role: "assistant",
				text: greeting,
				at: (/* @__PURE__ */ new Date()).toISOString()
			}] : []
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
		if (thread.title === "New conversation" && message.role === "user") thread.title = message.text.slice(0, 48);
		writeJson(userId, "chats", threads);
		return thread;
	},
	reply(categoryId, text, lang) {
		return demoReply(categoryId, text, lang);
	},
	remove(userId, threadId) {
		writeJson(userId, "chats", readJson(userId, "chats", []).filter((t) => t.id !== threadId));
	}
};
function ChatPanel({ category }) {
	const { t, language, userId, activeProfileId, version, bump } = useApp();
	const [tick, setTick] = (0, import_react.useState)(0);
	const [activeId, setActiveId] = (0, import_react.useState)(null);
	const [input, setInput] = (0, import_react.useState)("");
	const [sending, setSending] = (0, import_react.useState)(false);
	const [pendingDelete, setPendingDelete] = (0, import_react.useState)(null);
	const creating = (0, import_react.useRef)(false);
	const scrollRef = (0, import_react.useRef)(null);
	const threads = (0, import_react.useMemo)(() => chatService.threads(userId, {
		profileId: activeProfileId,
		categoryId: category.id
	}), [
		userId,
		activeProfileId,
		category.id,
		version,
		tick
	]);
	(0, import_react.useEffect)(() => {
		if (threads.length && !threads.some((thread) => thread.id === activeId)) setActiveId(threads[0].id);
	}, [threads, activeId]);
	(0, import_react.useEffect)(() => {
		if (!activeProfileId || threads.length > 0 || creating.current) return;
		creating.current = true;
		const thread = chatService.createThread(userId, {
			profileId: activeProfileId,
			categoryId: category.id,
			greeting: GREETINGS[category.id]
		});
		setActiveId(thread.id);
		setTick((v) => v + 1);
		setTimeout(() => {
			creating.current = false;
		}, 300);
	}, [
		threads.length,
		activeProfileId,
		userId,
		category.id
	]);
	const thread = threads.find((item) => item.id === activeId) || threads[0] || null;
	(0, import_react.useEffect)(() => {
		if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
	}, [thread?.messages.length, sending]);
	const newChat = () => {
		const created = chatService.createThread(userId, {
			profileId: activeProfileId,
			categoryId: category.id,
			greeting: GREETINGS[category.id]
		});
		setActiveId(created.id);
		setTick((v) => v + 1);
	};
	const send = (text) => {
		const message = (text ?? input).trim();
		if (!message || !thread || sending) return;
		if (message.length > 500) return;
		setInput("");
		setSending(true);
		chatService.append(userId, thread.id, {
			id: `msg_${Date.now()}`,
			role: "user",
			text: message,
			at: (/* @__PURE__ */ new Date()).toISOString()
		});
		setTick((v) => v + 1);
		setTimeout(() => {
			chatService.append(userId, thread.id, {
				id: `msg_${Date.now() + 1}`,
				role: "assistant",
				text: chatService.reply(category.id, message, language),
				at: (/* @__PURE__ */ new Date()).toISOString()
			});
			setSending(false);
			setTick((v) => v + 1);
		}, 700);
	};
	const removeThread = () => {
		if (pendingDelete) {
			chatService.remove(userId, pendingDelete.id);
			setActiveId(null);
			setTick((v) => v + 1);
		}
		setPendingDelete(null);
	};
	const suggestions = category.suggestions;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid min-w-0 gap-3 lg:grid-cols-[260px_1fr]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "min-w-0 rounded-2xl border border-border bg-card p-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-2 flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "font-heading text-[12.5px] font-semibold",
							children: [
								category.name,
								" ",
								t("aiAssistant")
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: newChat,
							className: "inline-flex items-center gap-1 rounded-lg border border-border px-2 py-1 text-[10.5px] font-medium hover:bg-muted",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquarePlus, { className: "h-3 w-3" }),
								" ",
								t("newChat")
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "max-h-[260px] space-y-1 overflow-y-auto lg:max-h-[420px]",
						children: threads.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-center gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setActiveId(item.id),
								className: cn("min-w-0 flex-1 rounded-lg px-2 py-1.5 text-start text-[11.5px]", item.id === thread?.id ? "bg-accent font-medium text-accent-foreground" : "hover:bg-muted"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block truncate",
									children: item.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "block text-[10px] text-muted-foreground",
									children: [
										item.messages.length,
										" ",
										t("messages")
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setPendingDelete(item),
								"aria-label": t("deleteChat"),
								className: "grid h-6 w-6 shrink-0 place-items-center rounded text-muted-foreground hover:bg-destructive/10 hover:text-destructive",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3 w-3" })
							})]
						}, item.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 rounded-lg bg-muted/60 px-2 py-1.5 text-[10px] leading-relaxed text-muted-foreground",
						children: "Demo replies only — no model or retrieval service is running."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "flex min-h-[460px] min-w-0 flex-col rounded-2xl border border-border bg-card",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 border-b border-border px-4 py-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grid h-7 w-7 place-items-center rounded-lg bg-primary/10 text-primary",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "truncate font-heading text-[12.5px] font-semibold",
								children: t("aiAssistant")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[10px] text-muted-foreground",
								children: t("assistantIntro")
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						ref: scrollRef,
						className: "flex-1 space-y-3 overflow-y-auto px-4 py-4",
						"aria-live": "polite",
						children: [thread?.messages.map((message) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: cn("flex", message.role === "user" ? "justify-end" : "justify-start"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: cn("max-w-[85%] rounded-2xl px-3 py-2 text-[12px] leading-relaxed", message.role === "user" ? "bg-primary text-primary-foreground" : "border border-border bg-background/70 text-foreground"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: cn(message.role === "assistant" && /[\u0600-\u06FF]/.test(message.text) && "urdu-prose"),
									children: message.text
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: cn("mt-1 font-mono text-[9.5px]", message.role === "user" ? "text-primary-foreground/70" : "text-muted-foreground"),
									children: formatTime(message.at)
								})]
							})
						}, message.id)), sending && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 text-[11px] text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }), " Thinking (demo)…"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "border-t border-border px-4 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mb-2 flex flex-wrap gap-1.5",
							children: suggestions.map((suggestion) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => send(language === "ur" ? suggestion.ur : suggestion.en),
								className: "rounded-full border border-border px-2.5 py-1 text-[10.5px] text-muted-foreground hover:border-primary/40 hover:text-foreground",
								children: language === "ur" ? suggestion.ur : suggestion.en
							}, suggestion.en))
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: (e) => {
								e.preventDefault();
								send();
							},
							className: "flex items-end gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										htmlFor: "chat-input",
										className: "sr-only",
										children: t("askQuestion")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
										id: "chat-input",
										rows: 2,
										maxLength: 500,
										value: input,
										onChange: (e) => setInput(e.target.value),
										onKeyDown: (e) => {
											if (e.key === "Enter" && !e.shiftKey) {
												e.preventDefault();
												send();
											}
										},
										placeholder: t("askQuestion"),
										className: "w-full resize-none rounded-xl border border-border bg-background px-3 py-2 text-[12px] outline-none focus:border-primary"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-1 text-end text-[9.5px] text-muted-foreground",
										children: [input.length, "/500"]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								disabled: !input.trim() || sending,
								className: "grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground disabled:opacity-50",
								"aria-label": t("send"),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "h-4 w-4 rtl:rotate-180" })
							})]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmDialog, {
				open: !!pendingDelete,
				onOpenChange: (open) => !open && setPendingDelete(null),
				title: t("deleteChat"),
				description: t("deleteConfirm"),
				confirmLabel: t("delete"),
				onConfirm: removeThread,
				destructive: true
			})
		]
	});
}
function CategoryAssistant() {
	const { categoryId } = Route$3.useParams();
	const category = getCategory(categoryId);
	if (!category) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChatPanel, { category }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Disclaimer, {})]
	});
}
export { CategoryAssistant as component };
