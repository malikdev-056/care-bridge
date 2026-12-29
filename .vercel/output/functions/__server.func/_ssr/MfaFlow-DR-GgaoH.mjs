import { __toESM } from "../_runtime.mjs";
import { Button } from "./authReturnTo-CCwKSlWW.mjs";
import { Label, finishSignIn, mfaSession } from "./label-CL5R4_7s.mjs";
import { CodeField, CopyKeyButton, INVALID_PHONE, MfaHeader, MfaNotice, PhoneField, RememberDevice, ResendLine, defaultDialCode, isPlausiblePhone, isTouchDevice, useAppInfo, useCooldown } from "./MfaParts-CirDzOWW.mjs";
import { require_react } from "../_libs/react+react-dom.mjs";
import { require_jsx_runtime } from "../_libs/react.mjs";
import { LoaderCircle } from "../_libs/lucide-react21.mjs";
// node_modules/.nitro/vite/services/ssr/assets/MfaFlow-DR-GgaoH.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var SMS_RESEND_SECONDS$1 = 30;
var FULL_CODE = "Enter the full 6-digit code";
function MfaMethodSetup({ session, method, onDone, onBack, signInPath }) {
	const [setup, setSetup] = (0, import_react.useState)(null);
	const [step, setStep] = (0, import_react.useState)("start");
	const [countryCode, setCountryCode] = (0, import_react.useState)(defaultDialCode);
	const [phoneNumber, setPhoneNumber] = (0, import_react.useState)("");
	const [code, setCode] = (0, import_react.useState)("");
	const [fieldError, setFieldError] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)(null);
	const [resendError, setResendError] = (0, import_react.useState)(null);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [cooldown, setCooldown] = useCooldown();
	const started = (0, import_react.useRef)(false);
	const fullPhone = `${countryCode}${phoneNumber}`;
	const run = async (action, onError) => {
		setBusy(true);
		try {
			return await action();
		} catch (err) {
			onError(err);
			return null;
		} finally {
			setBusy(false);
		}
	};
	(0, import_react.useEffect)(() => {
		if (method !== "totp" || started.current) return;
		started.current = true;
		run(() => session.setupAuthenticator(), setError).then((result) => result && setSetup(result));
	}, [method, session]);
	const sendCode = async () => {
		setFieldError(null);
		setError(null);
		setResendError(null);
		if (!isPlausiblePhone(fullPhone)) {
			setFieldError(INVALID_PHONE);
			return;
		}
		if (await run(() => session.sendPhoneCode(fullPhone), (err) => {
			if (err.message?.toLowerCase().includes("phone")) setFieldError("Invalid phone number. Please check the number and try again.");
			else setError(err);
		})) {
			setStep("code");
			setCode("");
			setCooldown(SMS_RESEND_SECONDS$1);
		}
	};
	const resend = async () => {
		if (cooldown > 0) return;
		setResendError(null);
		try {
			await session.sendPhoneCode(fullPhone);
			setCooldown(SMS_RESEND_SECONDS$1);
		} catch (err) {
			setResendError(err.message || "Failed to resend");
		}
	};
	const confirm = async (value = code) => {
		if (busy) return;
		if (value.length !== 6) {
			setFieldError(FULL_CODE);
			return;
		}
		setFieldError(null);
		setError(null);
		const result = await run(() => method === "totp" ? session.confirmAuthenticator(value) : session.confirmPhone(value), (err) => err.mustSignInAgain ? setError(err) : setFieldError(err.message || "Invalid code"));
		if (result) onDone(result);
	};
	const backToStart = () => {
		setStep("start");
		setCode("");
		setFieldError(null);
		setError(null);
		setResendError(null);
	};
	const actions = (secondary, onSecondary, primary, onPrimary, disabled = false) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid grid-cols-2 gap-3 pt-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			variant: "outline",
			className: "h-11",
			disabled: busy,
			onClick: onSecondary,
			children: secondary
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
			className: "h-11",
			disabled: busy || disabled,
			onClick: onPrimary,
			children: [busy && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 mr-2 animate-spin" }), primary]
		})]
	});
	if (method === "totp" && step === "start") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-lg font-semibold text-center",
				children: "Set up your authenticator app"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MfaNotice, {
				error,
				signInPath
			}),
			!setup && !error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mx-auto w-6 h-6 animate-spin text-muted-foreground" }),
			setup && (isTouchDevice() ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3 text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
						className: "list-decimal pl-5 space-y-1 text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Copy the key below." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "In your authenticator app, add an account and paste the key." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Come back here and enter the code the app shows." })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
						className: "block rounded-lg border border-border px-3 py-3 text-center font-mono font-medium tracking-wider break-all",
						children: setup.secret_formatted
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CopyKeyButton, {
						text: setup.secret_formatted,
						wide: true
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col items-center gap-2 text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-medium",
						children: "Scan the QR code with your authenticator app"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: setup.qr_code,
						alt: "QR code for authenticator app setup",
						className: "w-36 h-36 rounded-lg border border-border bg-white p-1"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-foreground mt-3",
						children: "Can't scan the code? Enter it manually:"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-center gap-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
							className: "font-mono font-medium tracking-wider break-all",
							children: setup.secret_formatted
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CopyKeyButton, { text: setup.secret_formatted })]
					})
				]
			})),
			actions("Cancel", onBack, "Continue", () => setStep("code"), !setup)
		]
	});
	if (method === "sms" && step === "start") {
		const phoneError = fieldError ?? (error && !error.mustSignInAgain ? error.message : null);
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg font-semibold text-center",
					children: "Enter your phone number"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground text-center",
					children: "A verification code will be sent to this number to confirm it's yours."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "mfa-phone",
						children: "Phone number"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneField, {
						countryCode,
						onCountryCodeChange: setCountryCode,
						phoneNumber,
						onPhoneNumberChange: (value) => {
							setPhoneNumber(value);
							setFieldError(null);
						},
						error: phoneError,
						onSubmit: !busy && phoneNumber.length >= 4 ? sendCode : void 0
					})]
				}),
				error?.mustSignInAgain && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MfaNotice, {
					error,
					signInPath
				}),
				actions("Cancel", onBack, "Send Code", sendCode, phoneNumber.length < 4)
			]
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-lg font-semibold text-center",
				children: method === "totp" ? "Enter a code from your authenticator app" : "Verify your phone number"
			}),
			method === "sms" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm text-muted-foreground text-center",
				children: [
					"A 6-digit code sent to ",
					countryCode,
					" ",
					phoneNumber
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col items-center gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeField, {
						id: "mfa-setup-code",
						value: code,
						onChange: (value) => {
							setCode(value);
							setFieldError(null);
						},
						onComplete: confirm,
						hasError: Boolean(fieldError)
					}),
					fieldError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-destructive",
						children: fieldError
					}),
					method === "totp" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: "Codes refresh every 30 seconds."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResendLine, {
						cooldown,
						onResend: resend,
						error: resendError
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MfaNotice, {
				error,
				signInPath
			}),
			actions("Back", backToStart, "Verify", () => confirm())
		]
	});
}
var SMS_RESEND_SECONDS = 60;
function MfaFlow({ challenge, returnTo, onManage }) {
	const session = (0, import_react.useMemo)(() => mfaSession(challenge), [challenge]);
	const finish = (result) => result.mfa_management_token && onManage ? onManage(session) : finishSignIn(result.access_token, returnTo);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "session-record-block",
		children: challenge.next_step === "enroll" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Enroll, {
			session,
			onDone: finish
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Verify, {
			session,
			challenge,
			returnTo,
			onDone: finish
		})
	});
}
function Enroll({ session, onDone }) {
	const [method, setMethod] = (0, import_react.useState)(null);
	const info = useAppInfo();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MfaHeader, {
		title: info && `${info.name || "This app"} requires multi-factor authentication`,
		description: method ? null : "Add a second sign-in step to keep your account secure. Choose how you want to get your codes."
	}), method ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MfaMethodSetup, {
		session,
		method,
		onDone,
		onBack: () => setMethod(null)
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			className: "w-full h-12 font-medium",
			onClick: () => setMethod("totp"),
			children: "Set up your authenticator app"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			variant: "outline",
			className: "w-full h-12 font-medium",
			onClick: () => setMethod("sms"),
			children: "Enter your phone number"
		})]
	})] });
}
function Verify({ session, challenge, returnTo, onDone }) {
	const methods = challenge.mfa_methods;
	const [method, setMethod] = (0, import_react.useState)(methods.includes("totp") ? "totp" : "sms");
	const [code, setCode] = (0, import_react.useState)("");
	const [remember, setRemember] = (0, import_react.useState)(true);
	const [error, setError] = (0, import_react.useState)(null);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [sending, setSending] = (0, import_react.useState)(false);
	const [cooldown, setCooldown] = useCooldown();
	const sent = (0, import_react.useRef)(false);
	const phone = challenge.phone_hint || "your phone";
	const sendCode = async () => {
		setError(null);
		setSending(true);
		try {
			await session.sendSignInCode();
			setCooldown(SMS_RESEND_SECONDS);
		} catch (err) {
			setError(err);
		} finally {
			setSending(false);
		}
	};
	(0, import_react.useEffect)(() => {
		if (method !== "sms" || sent.current) return;
		sent.current = true;
		sendCode();
	}, [method]);
	const verify = async (value = code) => {
		if (busy || value.length < 6) return;
		setError(null);
		setBusy(true);
		try {
			onDone(await session.verify(value, method, remember));
		} catch (err) {
			setError(err);
			setCode("");
			setBusy(false);
		}
	};
	const other = methods.find((value) => value !== method);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MfaHeader, { title: "Verify your identity" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MfaNotice, { error }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted-foreground text-center",
				children: method === "totp" ? "Enter the code from your authenticator app" : sending && !cooldown ? `Sending code to ${phone}…` : `Enter the code sent to ${phone}`
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeField, {
				id: "mfa-code",
				value: code,
				onChange: setCode,
				onComplete: verify
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RememberDevice, {
				checked: remember,
				onChange: setRemember
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				className: "w-full h-12 font-medium",
				disabled: busy || code.length < 6,
				onClick: () => verify(),
				children: [busy && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 mr-2 animate-spin" }), busy ? "Verifying..." : "Verify"]
			}),
			method === "sms" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResendLine, {
				cooldown,
				disabled: sending,
				onResend: sendCode
			}),
			other && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "outline",
				className: "w-full",
				onClick: () => {
					setMethod(other);
					setCode("");
					setError(null);
				},
				children: other === "sms" ? "Verify via Text Message" : "Verify via Authenticator App"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "text-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: returnTo && returnTo !== "/" ? "/login?returnTo=" + encodeURIComponent(returnTo) : "/login",
					className: "text-sm text-muted-foreground hover:underline",
					children: "Back to Login"
				})
			})
		]
	})] });
}
export { MfaFlow, MfaMethodSetup };
