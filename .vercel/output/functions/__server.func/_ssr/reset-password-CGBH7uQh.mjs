import { __toESM } from "../_runtime.mjs";
import { Button, base44 } from "./authReturnTo-CCwKSlWW.mjs";
import { AuthLayout } from "./router-BcXKflYU.mjs";
import { useAppInfo } from "./MfaParts-CirDzOWW.mjs";
import { AuthError, SubmitButton } from "./parts-A9ktphBK.mjs";
import { BreachedPasswordNote, PasswordRequirements, UNMET_POLICY_MESSAGE, passwordErrorMessage, passwordRules } from "./passwordPolicy-De-HfTps.mjs";
import { Input, Label } from "./label-CL5R4_7s.mjs";
import { require_react } from "../_libs/react+react-dom.mjs";
import { Link } from "../_libs/@tanstack/react-router+[3...].mjs";
import { require_jsx_runtime } from "../_libs/react.mjs";
import { TriangleAlert } from "../_libs/lucide-react36.mjs";
import { Lock } from "../_libs/lucide-react9.mjs";
// node_modules/.nitro/vite/services/ssr/assets/reset-password-CGBH7uQh.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ResetPasswordPage() {
	const token = new URLSearchParams(window.location.search).get("token");
	const [password, setPassword] = (0, import_react.useState)("");
	const [confirm, setConfirm] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [breachedNote, setBreachedNote] = (0, import_react.useState)(false);
	const rules = passwordRules(useAppInfo()?.password_policy, password);
	async function submit(e) {
		e.preventDefault();
		setError("");
		if (!rules.every((rule) => rule.met)) {
			setError(UNMET_POLICY_MESSAGE);
			return;
		}
		if (password !== confirm) {
			setError("Passwords do not match");
			return;
		}
		setBusy(true);
		try {
			if ((await base44.auth.resetPassword({
				resetToken: token,
				newPassword: password
			}))?.password_breached) {
				setBreachedNote(true);
				setBusy(false);
				return;
			}
			window.location.href = "/login";
		} catch (err) {
			setError(passwordErrorMessage(err, rules, "Failed to reset password"));
			setBusy(false);
		}
	}
	if (!token) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthLayout, {
		icon: TriangleAlert,
		title: "Invalid reset link",
		subtitle: "This password reset link is missing or invalid",
		footer: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/forgot-password",
			className: "font-medium text-primary hover:underline",
			children: "Request a new link"
		}),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-center text-sm text-foreground",
			children: "The link you used appears to be incomplete. Please request a new password reset email."
		})
	});
	if (breachedNote) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthLayout, {
		icon: Lock,
		title: "Password updated",
		subtitle: "You can sign in with your new password",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BreachedPasswordNote, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			className: "h-12 w-full font-medium",
			onClick: () => {
				window.location.href = "/login";
			},
			children: "Continue to sign in"
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthLayout, {
		icon: Lock,
		title: "New password",
		subtitle: "Enter your new password below",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthError, { children: error }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: submit,
			className: "space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "reset-password",
							children: "New password"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
								className: "absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "reset-password",
								type: "password",
								autoComplete: "new-password",
								autoFocus: true,
								placeholder: "••••••••",
								value: password,
								onChange: (e) => setPassword(e.target.value),
								className: "h-12 pl-10",
								"aria-describedby": rules.length ? "reset-password-requirements" : void 0,
								required: true
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PasswordRequirements, {
							id: "reset-password-requirements",
							rules
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "reset-confirm",
						children: "Confirm password"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
							className: "absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "reset-confirm",
							type: "password",
							autoComplete: "new-password",
							placeholder: "••••••••",
							value: confirm,
							onChange: (e) => setConfirm(e.target.value),
							className: "h-12 pl-10",
							required: true
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SubmitButton, {
					busy,
					busyLabel: "Resetting...",
					children: "Reset password"
				})
			]
		})]
	});
}
var SplitComponent = ResetPasswordPage;
export { SplitComponent as component };
