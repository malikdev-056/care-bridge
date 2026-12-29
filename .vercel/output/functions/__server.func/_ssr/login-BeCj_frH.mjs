import { __toESM } from "../_runtime.mjs";
import { Button, base44, getAppParams, isLocalAuthMode, safeReturnTo } from "./authReturnTo-CCwKSlWW.mjs";
import { AuthLayout, loginLocalAccount } from "./router-BcXKflYU.mjs";
import { AuthError, AuthLink, GoogleButton, OrDivider, SubmitButton } from "./parts-A9ktphBK.mjs";
import { Input, Label } from "./label-CL5R4_7s.mjs";
import { MfaFlow } from "./MfaFlow-DR-GgaoH.mjs";
import { CodeField, MfaScreen, useAppInfo, useCooldown } from "./MfaParts-CirDzOWW.mjs";
import { require_react } from "../_libs/react+react-dom.mjs";
import { require_jsx_runtime } from "../_libs/react.mjs";
import { LoaderCircle } from "../_libs/lucide-react21.mjs";
import { Lock } from "../_libs/lucide-react9.mjs";
import { LogIn } from "../_libs/lucide-react22.mjs";
import { Mail } from "../_libs/lucide-react24.mjs";
// node_modules/.nitro/vite/services/ssr/assets/login-BeCj_frH.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var appId = () => getAppParams().appId;
function authPath(suffix) {
	if (!/^[a-f0-9]{24}$/i.test(appId())) throw new Error("Invalid app ID");
	return `/api/apps/${appId()}/auth/${suffix}`;
}
async function post$1(suffix, body, token) {
	const response = await fetch(authPath(suffix), {
		method: "POST",
		credentials: "include",
		headers: {
			"Content-Type": "application/json",
			...token ? { Authorization: `Bearer ${token}` } : {}
		},
		body: JSON.stringify(body)
	});
	const result = await response.json();
	if (!response.ok) throw new Error(result.error?.message || result.detail || "Unable to sign in");
	return result;
}
async function loginWithMfa(email, password) {
	const result = await post$1("login", {
		email,
		password
	});
	if (result.access_token) base44.auth.setToken(result.access_token);
	return result;
}
var FIRST_RESEND_SECONDS = 60;
var INVALID_CODE = "That code didn't work. Check it, or get a new one.";
var TOO_MANY_ATTEMPTS = "Too many attempts. Wait a minute and try again.";
var CODE_REFUSED = "This email can't sign in with a code. Use single sign-on if your organization has it, or contact the app admin.";
function codeFailure(err, fallback) {
	if (err.status === 429) return TOO_MANY_ATTEMPTS;
	if (err.status === 403) return CODE_REFUSED;
	return fallback;
}
function formatWait(seconds) {
	return seconds >= 60 ? `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}` : `${seconds}s`;
}
async function post(path, body) {
	const { appId } = getAppParams();
	if (!/^[a-f0-9]{24}$/i.test(appId)) throw new Error("Invalid app ID");
	const response = await fetch(`/api/apps/${appId}/${path}`, {
		method: "POST",
		credentials: "include",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(body)
	});
	const result = await response.json().catch(() => ({}));
	if (!response.ok) {
		const error = new Error(result.error?.message || result.detail || "Something went wrong. Try again.");
		error.status = response.status;
		throw error;
	}
	return result;
}
function LoginPage() {
	const resolvedReturnTo = safeReturnTo();
	const returnTo = resolvedReturnTo === "/" ? "/dashboard" : resolvedReturnTo;
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [mfaChallenge, setMfaChallenge] = (0, import_react.useState)(null);
	const [step, setStep] = (0, import_react.useState)("form");
	const [codeResent, setCodeResent] = (0, import_react.useState)(false);
	const [usePassword, setUsePassword] = (0, import_react.useState)(false);
	const [code, setCode] = (0, import_react.useState)("");
	const [sending, setSending] = (0, import_react.useState)(false);
	const [cooldown, setCooldown] = useCooldown();
	const sendsTo = (0, import_react.useRef)({});
	const [confirmationToken, setConfirmationToken] = (0, import_react.useState)(null);
	const appInfo = useAppInfo();
	const authConfig = appInfo?.auth_config;
	const emailCodeEnabled = authConfig ? authConfig.enable_email_code_login : true;
	const passwordEnabled = authConfig ? authConfig.enable_username_password : true;
	async function submit(e) {
		e.preventDefault();
		setError("");
		setBusy(true);
		try {
			if (isLocalAuthMode()) {
				await loginLocalAccount(email, password);
				window.location.href = returnTo;
				return;
			}
			const result = await loginWithMfa(email, password);
			if (result.mfa_required) {
				setMfaChallenge(result);
				return;
			}
			window.location.href = returnTo;
		} catch (err) {
			setError(err.message || "Invalid email or password");
			setBusy(false);
		}
	}
	async function sendCode(e) {
		e?.preventDefault();
		if (!email) {
			setError("Enter your email to get a sign-in code");
			return;
		}
		setError("");
		setCodeResent(false);
		setSending(true);
		try {
			await post("auth/email-codes", { email });
			setConfirmationToken(null);
			setCode("");
			setCodeResent(step === "code");
			setStep("code");
			const sends = sendsTo.current[email] || 0;
			sendsTo.current[email] = sends + 1;
			setCooldown(Math.min(FIRST_RESEND_SECONDS * 2 ** sends, 600));
		} catch (err) {
			setError(err.status === 400 ? "We can't send a code to this address. Check it and try again." : codeFailure(err, "We couldn't send the code. Try again."));
		} finally {
			setSending(false);
		}
	}
	async function verifyCode(value = code) {
		if (busy || value.length < 6) return;
		setError("");
		setCodeResent(false);
		setBusy(true);
		let token = confirmationToken;
		try {
			if (!token) {
				const result = await post("auth/email-codes/verifications", {
					email,
					code: value
				});
				if (result.mfa_required) {
					setMfaChallenge(result);
					return;
				}
				if (!result.pending_approval) {
					base44.auth.setToken(result.access_token);
					window.location.href = returnTo;
					return;
				}
				token = result.confirmation_token;
				setConfirmationToken(token);
			}
			await post("access-requests", { confirmation_token: token });
			setStep("access_requested");
			setBusy(false);
		} catch (err) {
			if (token) setError("Something went wrong. Try again.");
			else setError(err.status === 400 ? INVALID_CODE : codeFailure(err, "Something went wrong. Try again."));
			setBusy(false);
		}
	}
	function backToLogin() {
		setError("");
		setCodeResent(false);
		setStep("form");
	}
	if (!appInfo) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-screen flex items-center justify-center bg-background",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
			className: "w-6 h-6 animate-spin text-muted-foreground",
			"aria-label": "Loading"
		})
	});
	if (mfaChallenge) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MfaScreen, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MfaFlow, {
		challenge: mfaChallenge,
		returnTo
	}) });
	if (step === "access_requested") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthLayout, {
		icon: Mail,
		title: "Access requested",
		subtitle: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			"We'll email ",
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("bdi", {
				className: "break-words",
				children: email
			}),
			" when the app owner approves it."
		] }),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			onClick: backToLogin,
			className: "block w-full text-center text-sm font-medium text-primary hover:underline",
			children: "Back to sign in"
		})
	});
	if (step === "code") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthLayout, {
		icon: Mail,
		title: "Check your email",
		subtitle: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			"Enter the 6-digit code we sent to ",
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("bdi", {
				className: "break-words",
				children: email
			}),
			"."
		] }),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthError, { children: error }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-4 session-record-block",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeField, {
					id: "login-code",
					value: code,
					onChange: setCode,
					onComplete: verifyCode
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					className: "h-12 w-full font-medium",
					disabled: busy || code.length < 6,
					onClick: () => verifyCode(),
					children: [busy && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
						className: "mr-2 h-4 w-4 animate-spin",
						"aria-hidden": "true"
					}), busy ? "Signing in..." : "Sign in"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1 text-center text-sm text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"Didn't get the code?",
						" ",
						cooldown > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Send a new code in ", formatWait(cooldown)] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: sending,
							onClick: sendCode,
							className: "font-semibold text-foreground hover:underline disabled:opacity-50",
							children: "Send a new code"
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						role: "status",
						children: codeResent && "We sent a new code. It can take a minute to arrive."
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: backToLogin,
					className: "block w-full text-center text-sm font-medium text-primary hover:underline",
					children: "Use a different email"
				}),
				passwordEnabled && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => {
						backToLogin();
						setUsePassword(true);
					},
					className: "block w-full text-center text-sm font-medium text-primary hover:underline",
					children: "Sign in with a password"
				})
			]
		})]
	});
	if (emailCodeEnabled && !usePassword) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthLayout, {
		icon: LogIn,
		title: "Welcome",
		subtitle: "Sign in or create your account",
		children: [
			authConfig?.enable_google_login && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GoogleButton, {
				returnTo,
				onError: setError
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrDivider, {})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthError, { children: error }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: sendCode,
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "login-email",
							children: "Email"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
								className: "absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "login-email",
								type: "email",
								autoComplete: "username email",
								autoFocus: true,
								placeholder: "you@example.com",
								value: email,
								onChange: (e) => setEmail(e.target.value),
								className: "h-12 pl-10",
								required: true
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SubmitButton, {
						busy: sending,
						busyLabel: "Sending...",
						children: "Continue"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-center text-sm text-muted-foreground",
						children: "We'll email you a 6-digit code to sign in or create your account. No password needed."
					}),
					passwordEnabled && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							setError("");
							setUsePassword(true);
						},
						className: "block w-full text-center text-sm font-medium text-primary hover:underline",
						children: "Sign in with a password"
					})
				]
			}),
			passwordEnabled && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-6 text-center text-sm text-muted-foreground",
				children: [
					"Don't have an account?",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthLink, {
						to: "/register",
						returnTo,
						children: "Create one"
					})
				]
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthLayout, {
		icon: LogIn,
		title: "Welcome back",
		subtitle: "Log in to your account",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GoogleButton, {
				returnTo,
				onError: setError
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrDivider, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthError, { children: error }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: submit,
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "login-email",
							children: "Email"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
								className: "absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "login-email",
								type: "email",
								autoComplete: "email",
								autoFocus: true,
								placeholder: "you@example.com",
								value: email,
								onChange: (e) => setEmail(e.target.value),
								className: "h-12 pl-10",
								required: true
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "login-password",
								children: "Password"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthLink, {
								to: "/forgot-password",
								returnTo,
								className: "text-xs text-primary hover:underline",
								children: "Forgot password?"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
								className: "absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "login-password",
								type: "password",
								autoComplete: "current-password",
								placeholder: "••••••••",
								value: password,
								onChange: (e) => setPassword(e.target.value),
								className: "h-12 pl-10",
								required: true
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SubmitButton, {
						busy,
						busyLabel: "Logging in...",
						children: "Log in"
					}),
					emailCodeEnabled && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							setError("");
							setUsePassword(false);
						},
						className: "block w-full text-center text-sm font-medium text-primary hover:underline",
						children: "Email me a sign-in code instead"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-6 text-center text-sm text-muted-foreground",
				children: [
					"Don't have an account?",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthLink, {
						to: "/register",
						returnTo,
						children: "Create one"
					})
				]
			})
		]
	});
}
var SplitComponent = LoginPage;
export { SplitComponent as component };
