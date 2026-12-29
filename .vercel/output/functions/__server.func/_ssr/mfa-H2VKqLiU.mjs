import { __toESM } from "../_runtime.mjs";
import { Button, getAppParams, safeReturnTo } from "./authReturnTo-CCwKSlWW.mjs";
import { GoogleIcon, Input, Label, MfaError, finishSignIn, resumeMfa, signInToManageMfa, signInWithProvider } from "./label-CL5R4_7s.mjs";
import { MfaFlow, MfaMethodSetup } from "./MfaFlow-DR-GgaoH.mjs";
import { CodeField, MfaHeader, MfaNotice, MfaScreen, ResendLine, useAppInfo, useCooldown } from "./MfaParts-CirDzOWW.mjs";
import { require_react } from "../_libs/react+react-dom.mjs";
import { require_jsx_runtime } from "../_libs/react.mjs";
import { LoaderCircle } from "../_libs/lucide-react21.mjs";
import { Lock } from "../_libs/lucide-react9.mjs";
import { Mail } from "../_libs/lucide-react24.mjs";
import { MessageSquare, Smartphone } from "../_libs/lucide-react26.mjs";
// node_modules/.nitro/vite/services/ssr/assets/mfa-H2VKqLiU.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var METHODS = [{
	id: "totp",
	name: "Authenticator app",
	icon: Smartphone,
	description: "Use an app like Google Authenticator or Duo to generate secure sign-in codes."
}, {
	id: "sms",
	name: "Text messages",
	icon: MessageSquare,
	description: "Get sign-in codes sent to your phone by text message."
}];
var SMS_RESEND_SECONDS = 30;
function MfaManage({ session, returnTo }) {
	const [status, setStatus] = (0, import_react.useState)(null);
	const [view, setView] = (0, import_react.useState)({ name: "list" });
	const [error, setError] = (0, import_react.useState)(null);
	const load = async () => {
		setError(null);
		try {
			setStatus(await session.status());
		} catch (err) {
			setError(err);
		}
	};
	(0, import_react.useEffect)(() => {
		load();
	}, [session]);
	const back = () => {
		setView({ name: "list" });
		load();
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "session-record-block",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MfaHeader, {
				title: "Two-factor authentication",
				description: "Add an extra layer of protection when signing in. You'll be asked for a code each time you sign in."
			}),
			view.name === "setup" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MfaMethodSetup, {
				session,
				method: view.method,
				signInPath: "/mfa",
				onDone: back,
				onBack: () => setView({ name: "list" })
			}),
			view.name === "disable" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Disable, {
				session,
				method: view.method,
				onDone: back,
				onBack: () => setView({ name: "list" })
			}),
			view.name === "list" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MfaNotice, {
						error,
						signInPath: "/mfa"
					}),
					!status && !error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mx-auto w-6 h-6 animate-spin text-muted-foreground" }),
					status && METHODS.map(({ id, name, icon: Icon, description }) => {
						const enrolled = status.methods.includes(id);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-3 rounded-lg border border-border p-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
									className: "w-5 h-5 text-muted-foreground shrink-0",
									"aria-hidden": "true"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex-1 min-w-[10rem]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-medium",
										children: name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted-foreground",
										children: enrolled ? id === "sms" && status.phone_hint ? `Enabled · ${status.phone_hint}` : "Enabled" : description
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex gap-2 ml-auto",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "sm",
										variant: "outline",
										onClick: () => setView({
											name: "setup",
											method: id
										}),
										children: enrolled ? "Replace" : "Enable"
									}), enrolled && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "sm",
										variant: "ghost",
										onClick: () => setView({
											name: "disable",
											method: id
										}),
										children: "Disable"
									})]
								})
							]
						}, id);
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						className: "w-full h-12 font-medium",
						onClick: () => {
							window.location.href = returnTo;
						},
						children: "Done"
					})
				]
			})
		]
	});
}
function Disable({ session, method, onDone, onBack }) {
	const [code, setCode] = (0, import_react.useState)("");
	const [codeSent, setCodeSent] = (0, import_react.useState)(method === "totp");
	const [error, setError] = (0, import_react.useState)(null);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [cooldown, setCooldown] = useCooldown();
	const run = async (task) => {
		setError(null);
		setBusy(true);
		try {
			return await task();
		} catch (err) {
			setError(err);
			return null;
		} finally {
			setBusy(false);
		}
	};
	const sendCode = async () => {
		if (await run(() => session.sendProofCode())) {
			setCodeSent(true);
			setCooldown(SMS_RESEND_SECONDS);
		}
	};
	const confirm = async (value = code) => {
		if (busy || value.length < 6) return;
		if (await run(() => session.removeMethod(method, value, method))) onDone();
		else setCode("");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-lg font-semibold text-center",
				children: method === "totp" ? "Enter a code from your authenticator app" : "Verify with a code sent to your phone"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MfaNotice, {
				error,
				signInPath: "/mfa"
			}),
			codeSent ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeField, {
				id: "mfa-disable-code",
				value: code,
				onChange: setCode,
				onComplete: confirm
			}), method === "sms" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResendLine, {
				cooldown,
				disabled: busy,
				onResend: sendCode
			})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				className: "w-full h-11",
				disabled: busy,
				onClick: sendCode,
				children: [busy && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 mr-2 animate-spin" }), "Send Code"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-3 pt-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					className: "h-11",
					disabled: busy,
					onClick: onBack,
					children: "Cancel"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					className: "h-11",
					disabled: busy || !codeSent || code.length < 6,
					onClick: () => confirm(),
					children: [busy && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 mr-2 animate-spin" }), "Verify & Disable"]
				})]
			})
		]
	});
}
var PROVIDERS = [
	{
		id: "google",
		flag: "enable_google_login",
		name: "Google"
	},
	{
		id: "microsoft",
		flag: "enable_microsoft_login",
		name: "Microsoft"
	},
	{
		id: "facebook",
		flag: "enable_facebook_login",
		name: "Facebook"
	},
	{
		id: "apple",
		flag: "enable_apple_login",
		name: "Apple"
	}
];
async function post(path, body) {
	const { appId } = getAppParams();
	if (!/^[a-f0-9]{24}$/i.test(appId)) throw new Error("Invalid app ID");
	const response = await fetch(`/api/apps/${appId}/${path}`, {
		method: "POST",
		credentials: "include",
		headers: {
			"Content-Type": "application/json",
			"X-App-Mfa-Action": "manage"
		},
		body: JSON.stringify(body)
	});
	const result = await response.json().catch(() => ({}));
	if (!response.ok) throw new MfaError(result.error?.message || result.detail || "Something went wrong. Try again.", response.status);
	return result;
}
var emailCode = (step, body) => post(step === "verify" ? "auth/email-codes/verifications" : "auth/email-codes", body);
function MfaPage() {
	const returnTo = safeReturnTo();
	const [challenge, setChallenge] = (0, import_react.useState)(null);
	const [managing, setManaging] = (0, import_react.useState)(null);
	const [resuming, setResuming] = (0, import_react.useState)(true);
	const [error, setError] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		resumeMfa().then((result) => {
			if (result?.access_token) return finishSignIn(result.access_token, returnTo);
			if (result) setChallenge(result);
			setResuming(false);
		}).catch((err) => {
			setError(err);
			setResuming(false);
		});
	}, []);
	if (resuming) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-screen flex items-center justify-center bg-background",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-8 h-8 animate-spin text-muted-foreground" })
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MfaScreen, { children: managing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MfaManage, {
		session: managing,
		returnTo
	}) : challenge ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MfaFlow, {
		challenge,
		returnTo,
		onManage: setManaging
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmIdentity, {
		returnTo,
		onChallenge: setChallenge,
		initialError: error
	}) });
}
function ConfirmIdentity({ returnTo, onChallenge, initialError }) {
	const info = useAppInfo();
	const options = info ? info.auth_config || {} : null;
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)(initialError);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [code, setCode] = (0, import_react.useState)("");
	const [codeSent, setCodeSent] = (0, import_react.useState)(false);
	const [requested, setRequested] = (0, import_react.useState)(false);
	const withPassword = options?.enable_username_password;
	const withCode = options?.enable_email_code_login;
	const sendCode = async () => {
		if (!email) return setError(/* @__PURE__ */ new Error("Enter your email to get a sign-in code"));
		setError(null);
		setBusy(true);
		try {
			await emailCode("request", { email });
			setCode("");
			setCodeSent(true);
		} catch (err) {
			setError(err);
		}
		setBusy(false);
	};
	const submit = async (e) => {
		e.preventDefault();
		if (!codeSent && !withPassword) return sendCode();
		setError(null);
		setBusy(true);
		try {
			const result = await (codeSent ? emailCode("verify", {
				email,
				code
			}) : signInToManageMfa(email, password));
			if (result.mfa_required) return onChallenge(result);
			if (!result.pending_approval) throw new Error("Something went wrong. Try again.");
			await post("access-requests", { confirmation_token: result.confirmation_token });
			setRequested(true);
			setBusy(false);
		} catch (err) {
			setError(err);
			setBusy(false);
		}
	};
	const withProvider = (provider) => signInWithProvider(provider, returnTo, { manage: true }).catch(setError);
	const providers = options ? PROVIDERS.filter((provider) => options[provider.flag] ?? provider.id === "google") : [];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MfaHeader, {
			title: info && `Welcome to ${info.name || "the app"}`,
			description: "Sign in to continue"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MfaNotice, { error }),
		requested && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			role: "status",
			className: "mb-4 text-sm text-center text-muted-foreground",
			children: "Your access request was sent. Once it's approved, sign in here to set up two-step verification."
		}),
		!options && !error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mx-auto w-6 h-6 animate-spin text-muted-foreground" }),
		options && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-4",
			children: [
				providers.map((provider) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "outline",
					className: "w-full h-12 text-sm font-medium",
					onClick: () => withProvider(provider.id),
					children: [
						provider.id === "google" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GoogleIcon, { className: "w-5 h-5 mr-2" }),
						"Continue with ",
						provider.name
					]
				}, provider.id)),
				(options.enable_sso_login || options.use_workspace_sso) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					className: "w-full h-12 text-sm font-medium",
					onClick: () => withProvider("sso"),
					children: "Continue with SSO"
				}),
				(withPassword || withCode) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: submit,
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "mfa-email",
								children: "Email"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
									className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "mfa-email",
									type: "email",
									autoComplete: "email",
									placeholder: "you@example.com",
									value: email,
									onChange: (e) => setEmail(e.target.value),
									className: "pl-10 h-12",
									required: true
								})]
							})]
						}),
						codeSent ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2 session-record-block",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "mfa-email-code",
								children: "Code from your email"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "mfa-email-code",
								inputMode: "numeric",
								autoComplete: "one-time-code",
								maxLength: 6,
								placeholder: "123456",
								value: code,
								onChange: (e) => setCode(e.target.value.replace(/\D/g, "")),
								className: "h-12",
								required: true
							})]
						}) : withPassword && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "mfa-password",
								children: "Password"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
									className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "mfa-password",
									type: "password",
									autoComplete: "current-password",
									placeholder: "••••••••",
									value: password,
									onChange: (e) => setPassword(e.target.value),
									className: "pl-10 h-12",
									required: true
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "submit",
							className: "w-full h-12 font-medium",
							disabled: busy,
							children: [busy && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 mr-2 animate-spin" }), codeSent || withPassword ? "Continue" : "Email me a sign-in code"]
						}),
						withCode && (codeSent || withPassword) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: "outline",
							className: "w-full h-12 font-medium",
							disabled: busy,
							onClick: sendCode,
							children: codeSent ? "Send a new code" : "Email me a sign-in code"
						})
					]
				})
			]
		})
	] });
}
var SplitComponent = MfaPage;
export { SplitComponent as component };
