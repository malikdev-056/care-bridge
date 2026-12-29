import { __toESM } from "../_runtime.mjs";
import { profileService, useApp } from "./AppContext-BfO6SANY.mjs";
import { PageHeader } from "./PageHeader-DDYqrvgf.mjs";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "./dialog-9WajxURp.mjs";
import { Button } from "./authReturnTo-CCwKSlWW.mjs";
import { ConfirmDialog } from "./ConfirmDialog-wAtrP8ot.mjs";
import { formatDate } from "./format-p9NLYasY.mjs";
import { require_react } from "../_libs/react+react-dom.mjs";
import { require_jsx_runtime } from "../_libs/react.mjs";
import { Check } from "../_libs/lucide-react6.mjs";
import { Pencil } from "../_libs/lucide-react27.mjs";
import { Plus } from "../_libs/lucide-react28.mjs";
import { Trash2 } from "../_libs/lucide-react34.mjs";
import { Users } from "../_libs/lucide-react40.mjs";
// node_modules/.nitro/vite/services/ssr/assets/profiles-uOhHOl7R.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var EMPTY = {
	name: "",
	relation: "Self",
	sex: "female",
	age: ""
};
function ProfileDialog({ open, onOpenChange, profile }) {
	const { t, userId, bump, setActiveProfile } = useApp();
	const [form, setForm] = (0, import_react.useState)(EMPTY);
	const [errors, setErrors] = (0, import_react.useState)({});
	(0, import_react.useEffect)(() => {
		if (open) {
			setForm(profile ? {
				name: profile.name,
				relation: profile.relation,
				sex: profile.sex,
				age: String(profile.age)
			} : EMPTY);
			setErrors({});
		}
	}, [open, profile]);
	const update = (key, value) => {
		setForm((prev) => ({
			...prev,
			[key]: value
		}));
		setErrors((prev) => ({
			...prev,
			[key]: void 0
		}));
	};
	const submit = (e) => {
		e.preventDefault();
		const next = {};
		if (!form.name.trim()) next.name = "Name is required.";
		if (!form.relation.trim()) next.relation = "Relation is required.";
		const age = Number(form.age);
		if (!form.age) next.age = "Age is required.";
		else if (age < 0 || age > 120) next.age = "Enter an age between 0 and 120.";
		setErrors(next);
		if (Object.keys(next).length) return;
		if (profile) profileService.update(userId, profile.id, form);
		else {
			const created = profileService.create(userId, form);
			setActiveProfile(created.id);
		}
		bump();
		onOpenChange(false);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-w-md",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
				className: "font-heading text-base",
				children: profile ? t("editProfile") : t("addProfile")
			}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: submit,
				className: "space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "profile-name",
							className: "mb-1 block text-[11.5px] font-medium",
							children: t("name")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "profile-name",
							value: form.name,
							onChange: (e) => update("name", e.target.value),
							className: "w-full rounded-xl border border-border bg-background px-3 py-2 text-[12.5px] outline-none focus:border-primary"
						}),
						errors.name && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-[10.5px] text-destructive",
							children: errors.name
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "profile-relation",
								className: "mb-1 block text-[11.5px] font-medium",
								children: t("relation")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "profile-relation",
								value: form.relation,
								onChange: (e) => update("relation", e.target.value),
								className: "w-full rounded-xl border border-border bg-background px-3 py-2 text-[12.5px] outline-none focus:border-primary"
							}),
							errors.relation && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-[10.5px] text-destructive",
								children: errors.relation
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "profile-age",
								className: "mb-1 block text-[11.5px] font-medium",
								children: t("age")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "profile-age",
								inputMode: "numeric",
								value: form.age,
								onChange: (e) => update("age", e.target.value.replace(/[^\d]/g, "")),
								className: "w-full rounded-xl border border-border bg-background px-3 py-2 text-[12.5px] outline-none focus:border-primary"
							}),
							errors.age && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-[10.5px] text-destructive",
								children: errors.age
							})
						] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mb-1 block text-[11.5px] font-medium",
						children: t("sex")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex gap-2",
						children: [{
							value: "female",
							label: t("female")
						}, {
							value: "male",
							label: t("male")
						}].map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => update("sex", option.value),
							"aria-pressed": form.sex === option.value,
							className: `rounded-lg border px-3 py-1.5 text-[11.5px] font-medium ${form.sex === option.value ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:bg-muted"}`,
							children: option.label
						}, option.value))
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, {
						className: "gap-2 pt-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: "outline",
							size: "sm",
							onClick: () => onOpenChange(false),
							children: t("cancel")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "submit",
							size: "sm",
							children: profile ? t("saveChanges") : t("save")
						})]
					})
				]
			})]
		})
	});
}
function ProfilesPage() {
	const { t, language, userId, profiles, activeProfile, setActiveProfile, bump } = useApp();
	const [dialogOpen, setDialogOpen] = (0, import_react.useState)(false);
	const [editing, setEditing] = (0, import_react.useState)(null);
	const [pendingDelete, setPendingDelete] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		setEditing(null);
	}, [dialogOpen]);
	const remove = () => {
		if (pendingDelete) {
			const remaining = profileService.remove(userId, pendingDelete.id);
			if (activeProfile?.id === pendingDelete.id && remaining[0]) setActiveProfile(remaining[0].id);
			bump();
		}
		setPendingDelete(null);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: t("activeProfile"),
			title: t("profiles"),
			description: "Each profile keeps its own reports, readings, trends and assistant chats.",
			icon: Users,
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => {
					setEditing(null);
					setDialogOpen(true);
				},
				className: "inline-flex items-center gap-2 rounded-xl bg-primary px-3.5 py-2 text-[12px] font-semibold text-primary-foreground",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-3.5 w-3.5" }),
					" ",
					t("addProfile")
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-3 sm:grid-cols-2 xl:grid-cols-3",
			children: [profiles.map((profile) => {
				const isActive = profile.id === activeProfile?.id;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: `rounded-2xl border bg-card p-4 ${isActive ? "border-primary/50 ring-1 ring-primary/20" : "border-border"}`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "grid h-10 w-10 place-items-center rounded-xl bg-accent text-[12px] font-semibold text-accent-foreground",
									children: profile.name.split(" ").slice(0, 2).map((p) => p[0]).join("")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "truncate font-heading text-sm font-semibold",
										children: profile.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-muted-foreground",
										children: [
											profile.relation,
											" · ",
											profile.age,
											" ",
											language === "ur" ? "سال" : "yrs"
										]
									})]
								})]
							}), isActive && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3 w-3" }),
									" ",
									t("activeProfile")
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 text-[10.5px] text-muted-foreground",
							children: [
								profile.sex === "male" ? t("male") : t("female"),
								" · since ",
								formatDate(profile.createdAt)
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 flex flex-wrap items-center gap-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setActiveProfile(profile.id),
									disabled: isActive,
									className: "rounded-lg border border-border px-2.5 py-1 text-[11px] font-medium hover:bg-muted disabled:opacity-50",
									children: isActive ? t("activeProfile") : t("switchProfile")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										setEditing(profile);
										setDialogOpen(true);
									},
									className: "inline-flex items-center gap-1 rounded-lg border border-border px-2.5 py-1 text-[11px] font-medium hover:bg-muted",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "h-3 w-3" }),
										" ",
										t("edit")
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setPendingDelete(profile),
									className: "inline-flex items-center gap-1 rounded-lg border border-border px-2.5 py-1 text-[11px] font-medium text-destructive hover:bg-destructive/10",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3 w-3" }),
										" ",
										t("delete")
									]
								})
							]
						})
					]
				}, profile.id);
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => {
					setEditing(null);
					setDialogOpen(true);
				},
				className: "flex min-h-[148px] flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-border bg-card/60 p-4 text-muted-foreground hover:border-primary/40 hover:text-primary",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-5 w-5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-[12px] font-medium",
					children: t("addProfile")
				})]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 text-[10.5px] text-muted-foreground",
			children: "Deleting a profile also removes its reports, readings and chats from this browser."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProfileDialog, {
			open: dialogOpen,
			onOpenChange: setDialogOpen,
			profile: editing
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmDialog, {
			open: !!pendingDelete,
			onOpenChange: (open) => !open && setPendingDelete(null),
			title: `${t("delete")} ${pendingDelete?.name || ""}`,
			description: "This also removes this profile's reports, readings and chats. This action cannot be undone.",
			confirmLabel: t("delete"),
			onConfirm: remove,
			destructive: true
		})
	] });
}
export { ProfilesPage as component };
