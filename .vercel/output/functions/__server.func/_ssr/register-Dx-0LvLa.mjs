import { __toESM } from "../_runtime.mjs";
import { Button, base44, getAppParams, isLocalAuthMode, safeReturnTo } from "./authReturnTo-CCwKSlWW.mjs";
import { AuthLayout, registerLocalAccount } from "./router-BcXKflYU.mjs";
import { MfaFlow } from "./MfaFlow-DR-GgaoH.mjs";
import { InputOTP, InputOTPGroup, InputOTPSlot, MfaScreen, useAppInfo } from "./MfaParts-CirDzOWW.mjs";
import { BreachedPasswordNote, PasswordRequirements, UNMET_POLICY_MESSAGE, passwordErrorMessage, passwordRules } from "./passwordPolicy-De-HfTps.mjs";
import { AuthError, AuthLink, GoogleButton, OrDivider, SubmitButton } from "./parts-A9ktphBK.mjs";
import { Input, Label } from "./label-CL5R4_7s.mjs";
import { require_react } from "../_libs/react+react-dom.mjs";
import { require_jsx_runtime } from "../_libs/react.mjs";
import { toast } from "../_libs/sonner.mjs";
import { Lock } from "../_libs/lucide-react9.mjs";
import { Mail } from "../_libs/lucide-react24.mjs";
import { UserPlus } from "../_libs/lucide-react38.mjs";
import { Qt } from "../_libs/input-otp.mjs";
// node_modules/.nitro/vite/services/ssr/assets/register-Dx-0LvLa.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
async function submitAccessRequest(confirmationToken) {
	const { appId } = getAppParams();
	if (!/^[a-f0-9]{24}$/i.test(appId)) throw new Error("Invalid app ID");
	const response = await fetch(`/api/apps/${appId}/access-requests`, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({ confirmation_token: confirmationToken })
	});
	if (!response.ok) {
		const { detail } = await response.json().catch(() => ({}));
		throw new Error(detail || "Could not send your access request. Please try again.");
	}
}
var isAlreadyVerified = (err) => err?.status === 400 && /already verified/i.test(err?.message ?? "");
/**
* The /register page: register → OTP → verifyOtp → setToken. Registration alone
* does not sign the user in (the account is unverified), so the code step is never
* skipped and loginViaEmailPassword is never called right after register.
*/
function RegisterPage() {
	const returnTo = safeReturnTo();
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [confirm, setConfirm] = (0, import_react.useState)("");
	const [otpCode, setOtpCode] = (0, import_react.useState)("");
	const [step, setStep] = (0, import_react.useState)("form");
	const [error, setError] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [mfaChallenge, setMfaChallenge] = (0, import_react.useState)(null);
	const [confirmationToken, setConfirmationToken] = (0, import_react.useState)(null);
	const [breached, setBreached] = (0, import_react.useState)(false);
	const rules = passwordRules(useAppInfo()?.password_policy, password);
	async function register(e) {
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
			if (isLocalAuthMode()) {
				await registerLocalAccount(email, password);
				window.location.href = returnTo === "/" ? "/welcome" : returnTo;
				return;
			}
			const result = await base44.auth.register({
				email,
				password
			});
			setBreached(Boolean(result?.password_breached));
			setStep("otp");
		} catch (err) {
			setError(passwordErrorMessage(err, rules, "Registration failed"));
		} finally {
			setBusy(false);
		}
	}
	async function verify(e) {
		e.preventDefault();
		setError("");
		setBusy(true);
		try {
			if (confirmationToken) {
				await submitAccessRequest(confirmationToken);
				setStep("access_requested");
				setBusy(false);
				return;
			}
			const result = await base44.auth.verifyOtp({
				email,
				otpCode
			});
			if (result?.mfa_required) {
				setMfaChallenge(result);
				return;
			}
			if (result?.pending_approval) {
				setConfirmationToken(result.confirmation_token);
				await submitAccessRequest(result.confirmation_token);
				setStep("access_requested");
				setBusy(false);
				return;
			}
			if (result?.access_token) base44.auth.setToken(result.access_token);
			if (result?.password_breached && !breached) {
				setStep("verified_with_note");
				setBusy(false);
				return;
			}
			window.location.href = returnTo;
		} catch (err) {
			if (isAlreadyVerified(err)) setStep("already_verified");
			else setError(err.message || "Invalid verification code");
			setBusy(false);
		}
	}
	async function resend() {
		setError("");
		setConfirmationToken(null);
		try {
			await base44.auth.resendOtp(email);
			toast("Code sent", { description: "Check your email for the new code." });
		} catch (err) {
			if (isAlreadyVerified(err)) setStep("already_verified");
			else setError(err.message || "Failed to resend code");
		}
	}
	if (mfaChallenge) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MfaScreen, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MfaFlow, {
		challenge: mfaChallenge,
		returnTo
	}) });
	if (step === "access_requested") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthLayout, {
		icon: UserPlus,
		title: "Access requested",
		subtitle: `We'll email ${email} when the app owner approves it.`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthLink, {
			to: "/login",
			returnTo,
			className: "block text-center text-sm font-medium text-primary hover:underline",
			children: "Back to sign in"
		})
	});
	if (step === "already_verified") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthLayout, {
		icon: UserPlus,
		title: "Create your account",
		subtitle: "Sign up to get started",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mb-4 text-sm text-muted-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-medium text-foreground",
				children: email
			}), " is already verified. Sign in to continue."]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthLink, {
			to: "/login",
			returnTo,
			className: "inline-flex h-12 w-full items-center justify-center rounded-md bg-primary text-sm font-medium text-primary-foreground hover:bg-primary/90",
			children: "Sign in"
		})]
	});
	if (step === "verified_with_note") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthLayout, {
		icon: UserPlus,
		title: "Email verified",
		subtitle: "Your account is ready",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BreachedPasswordNote, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			className: "h-12 w-full font-medium",
			onClick: () => {
				window.location.href = returnTo;
			},
			children: "Continue"
		})]
	});
	if (step === "otp") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthLayout, {
		icon: UserPlus,
		title: "Create your account",
		subtitle: "Sign up to get started",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: verify,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mb-4 text-sm text-muted-foreground",
					children: [
						"We sent a 6-digit code to ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-medium text-foreground",
							children: email
						}),
						"."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthError, { children: error }),
				breached && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BreachedPasswordNote, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					dir: "ltr",
					className: "mb-6 flex justify-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputOTP, {
						maxLength: 6,
						pattern: Qt,
						pasteTransformer: (text) => text.replace(/\D/g, ""),
						value: otpCode,
						onChange: setOtpCode,
						autoFocus: true,
						autoComplete: "one-time-code",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputOTPGroup, { children: [
							0,
							1,
							2,
							3,
							4,
							5
						].map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputOTPSlot, { index: i }, i)) })
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SubmitButton, {
					busy,
					busyLabel: "Verifying...",
					disabled: busy || otpCode.length < 6,
					children: "Verify"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-4 text-center text-sm text-muted-foreground",
					children: [
						"Didn't receive the code?",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: resend,
							className: "font-medium text-primary hover:underline",
							children: "Resend"
						})
					]
				})
			]
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthLayout, {
		icon: UserPlus,
		title: "Create your account",
		subtitle: "Sign up to get started",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GoogleButton, {
				returnTo,
				onError: setError
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrDivider, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthError, { children: error }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: register,
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "register-email",
							children: "Email"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
								className: "absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "register-email",
								type: "email",
								autoComplete: "email",
								autoFocus: true,
								placeholder: "you@example.com",
								value: email,
								onChange: (e) => setEmail(e.target.value),
								className: "h-12 pl-10",
								disabled: busy,
								required: true
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "register-password",
								children: "Password"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
									className: "absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "register-password",
									type: "password",
									autoComplete: "new-password",
									placeholder: "••••••••",
									value: password,
									onChange: (e) => setPassword(e.target.value),
									className: "h-12 pl-10",
									disabled: busy,
									"aria-describedby": rules.length ? "register-password-requirements" : void 0,
									required: true
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PasswordRequirements, {
								id: "register-password-requirements",
								rules
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "register-confirm",
							children: "Confirm password"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
								className: "absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "register-confirm",
								type: "password",
								autoComplete: "new-password",
								placeholder: "••••••••",
								value: confirm,
								onChange: (e) => setConfirm(e.target.value),
								className: "h-12 pl-10",
								disabled: busy,
								required: true
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SubmitButton, {
						busy,
						busyLabel: "Creating account...",
						children: "Create account"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-6 text-center text-sm text-muted-foreground",
				children: [
					"Already have an account?",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthLink, {
						to: "/login",
						returnTo,
						children: "Log in"
					})
				]
			})
		]
	});
}
var SplitComponent = RegisterPage;
export { SplitComponent as component };
