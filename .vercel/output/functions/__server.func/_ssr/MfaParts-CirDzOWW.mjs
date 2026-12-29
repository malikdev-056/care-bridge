import { __toESM } from "../_runtime.mjs";
import { Button, cn, isLocalAuthMode, safeReturnTo } from "./authReturnTo-CCwKSlWW.mjs";
import "./dialog-9WajxURp.mjs";
import { Input, Label, loadSignInOptions } from "./label-CL5R4_7s.mjs";
import { require_react } from "../_libs/react+react-dom.mjs";
import { require_jsx_runtime } from "../_libs/react.mjs";
import { Check } from "../_libs/lucide-react6.mjs";
import { ChevronsUpDown, Copy, Minus } from "../_libs/lucide-react9.mjs";
import { Search } from "../_libs/lucide-react29.mjs";
import { ShieldCheck } from "../_libs/lucide-react31.mjs";
import { _e } from "../_libs/cmdk.mjs";
import { $t, Nt, Qt } from "../_libs/input-otp.mjs";
import { Popover as Popover$1, PopoverContent as PopoverContent$1, PopoverPortal, PopoverTrigger as PopoverTrigger$1 } from "../_libs/@radix-ui/react-popover+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/MfaParts-CirDzOWW.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Command$1 = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(_e, {
	ref,
	className: cn("flex h-full w-full flex-col overflow-hidden rounded-md bg-popover text-popover-foreground", className),
	...props
}));
Command$1.displayName = _e.displayName;
var CommandInput = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: "flex items-center border-b px-3",
	"cmdk-input-wrapper": "",
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "mr-2 h-4 w-4 shrink-0 opacity-50" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(_e.Input, {
		ref,
		className: cn("flex h-10 w-full rounded-md bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50", className),
		...props
	})]
}));
CommandInput.displayName = _e.Input.displayName;
var CommandList = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(_e.List, {
	ref,
	className: cn("max-h-[300px] overflow-y-auto overflow-x-hidden", className),
	...props
}));
CommandList.displayName = _e.List.displayName;
var CommandEmpty = import_react.forwardRef((props, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(_e.Empty, {
	ref,
	className: "py-6 text-center text-sm",
	...props
}));
CommandEmpty.displayName = _e.Empty.displayName;
var CommandGroup = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(_e.Group, {
	ref,
	className: cn("overflow-hidden p-1 text-foreground [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground", className),
	...props
}));
CommandGroup.displayName = _e.Group.displayName;
var CommandSeparator = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(_e.Separator, {
	ref,
	className: cn("-mx-1 h-px bg-border", className),
	...props
}));
CommandSeparator.displayName = _e.Separator.displayName;
var CommandItem = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(_e.Item, {
	ref,
	className: cn("relative flex cursor-default gap-2 select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none data-[disabled=true]:pointer-events-none data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground data-[disabled=true]:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", className),
	...props
}));
CommandItem.displayName = _e.Item.displayName;
var CommandShortcut = ({ className, ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("ml-auto text-xs tracking-widest text-muted-foreground", className),
		...props
	});
};
CommandShortcut.displayName = "CommandShortcut";
var InputOTP = import_react.forwardRef(({ className, containerClassName, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	dir: "ltr",
	className: "contents",
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)($t, {
		ref,
		containerClassName: cn("flex items-center gap-2 has-[:disabled]:opacity-50", containerClassName),
		className: cn("disabled:cursor-not-allowed", className),
		...props
	})
}));
InputOTP.displayName = "InputOTP";
var InputOTPGroup = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	ref,
	className: cn("flex items-center", className),
	...props
}));
InputOTPGroup.displayName = "InputOTPGroup";
var InputOTPSlot = import_react.forwardRef(({ index, className, ...props }, ref) => {
	const { char, hasFakeCaret, isActive } = import_react.useContext(Nt).slots[index];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref,
		className: cn("relative flex h-9 w-9 items-center justify-center border-y border-r border-muted-foreground text-sm shadow-sm transition-all first:rounded-l-md first:border-l last:rounded-r-md", isActive && "z-10 ring-2 ring-ring", className),
		...props,
		children: [char, hasFakeCaret && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "pointer-events-none absolute inset-0 flex items-center justify-center",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-4 w-px animate-caret-blink bg-foreground duration-1000" })
		})]
	});
});
InputOTPSlot.displayName = "InputOTPSlot";
var InputOTPSeparator = import_react.forwardRef(({ ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	ref,
	role: "separator",
	...props,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, {})
}));
InputOTPSeparator.displayName = "InputOTPSeparator";
var Popover = Popover$1;
var PopoverTrigger = PopoverTrigger$1;
var PopoverContent = import_react.forwardRef(({ className, align = "center", sideOffset = 4, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverPortal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverContent$1, {
	ref,
	align,
	sideOffset,
	className: cn("z-50 w-72 rounded-md border bg-popover p-4 text-popover-foreground shadow-md outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2", className),
	...props
}) }));
PopoverContent.displayName = PopoverContent$1.displayName;
var appInfo;
function useAppInfo() {
	const [info, setInfo] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (isLocalAuthMode()) {
			setInfo({ auth_config: {
				enable_email_code_login: false,
				enable_username_password: true,
				enable_google_login: false
			} });
			return;
		}
		appInfo ||= loadSignInOptions().catch(() => {
			appInfo = void 0;
			return {};
		});
		appInfo.then((value) => setInfo(value || {}));
	}, []);
	return info;
}
function MfaScreen({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-screen flex items-center justify-center bg-background px-4 py-8",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "w-full max-w-md bg-card rounded-2xl shadow-sm border border-border p-8",
			children
		})
	});
}
function MfaHeader({ title, description }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col items-center text-center mb-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary mb-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
					className: "w-7 h-7 text-primary-foreground",
					"aria-hidden": "true"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-2xl font-bold tracking-tight text-foreground min-h-[2rem]",
				children: title
			}),
			description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-muted-foreground mt-2",
				children: description
			})
		]
	});
}
function CodeField({ id, label = "Enter the 6-digit code", value, onChange, onComplete, hasError = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
			htmlFor: id,
			className: "block text-center font-normal text-muted-foreground",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			dir: "ltr",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputOTP, {
				id,
				maxLength: 6,
				pattern: Qt,
				pasteTransformer: (text) => text.replace(/\D/g, ""),
				value,
				autoFocus: true,
				autoComplete: "one-time-code",
				containerClassName: "justify-center",
				onChange: (next) => {
					onChange(next);
					if (next.length === 6) onComplete?.(next);
				},
				onKeyDown: (e) => {
					if (e.key === "Enter" && onComplete) {
						e.preventDefault();
						onComplete(value);
					}
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputOTPGroup, { children: [
					0,
					1,
					2,
					3,
					4,
					5
				].map((index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputOTPSlot, {
					index,
					className: hasError ? "bg-background text-foreground border-destructive" : "bg-background text-foreground"
				}, index)) })
			})
		})]
	});
}
function ResendLine({ cooldown, disabled, onResend, error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-1 text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "text-sm text-muted-foreground",
			children: [
				"Didn't receive a code?",
				" ",
				cooldown > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Resend in ", formatWait(cooldown)] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					disabled,
					onClick: onResend,
					className: "font-semibold text-foreground hover:underline disabled:opacity-50",
					children: "Resend"
				})
			]
		}), error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-destructive",
			children: error
		})]
	});
}
var INVALID_PHONE = "Invalid phone number. Please check the number and try again.";
var COUNTRY_DIAL_CODES = new Map("af93 ax358 al355 dz213 as1684 ad376 ao244 ai1264 aq672 ag1268 ar54 am374 aw297 au61 at43 az994 bs1242 bh973 bd880 bb1246 by375 be32 bz501 bj229 bm1441 bt975 bo591 ba387 bw267 bv47 br55 io246 vg1284 bn673 bg359 bf226 bi257 kh855 cm237 ca1 cv238 bq599 ky1345 cf236 td235 cl56 cn86 cx61 cc61 co57 km269 cd243 cg242 ck682 cr506 ci225 hr385 cu53 cw599 cy357 cz420 dk45 dj253 dm1767 do1 ec593 eg20 sv503 gq240 er291 ee372 et251 fk500 fo298 fj679 fi358 fr33 gf594 pf689 tf262 ga241 gm220 ge995 de49 gh233 gi350 gr30 gl299 gd1473 gp590 gu1671 gt502 gg44 gn224 gw245 gy592 ht509 hm672 hn504 hk852 hu36 is354 in91 id62 ir98 iq964 ie353 im44 il972 it39 jm1876 jp81 je44 jo962 kz7 ke254 ki686 xk383 kw965 kg996 la856 lv371 lb961 ls266 lr231 ly218 li423 lt370 lu352 mo853 mk389 mg261 mw265 my60 mv960 ml223 mt356 mh692 mq596 mr222 mu230 yt262 mx52 fm691 md373 mc377 mn976 me382 ms1664 ma212 mz258 mm95 na264 nr674 np977 nl31 nc687 nz64 ni505 ne227 ng234 nu683 nf672 kp850 mp1670 no47 om968 pk92 pw680 ps970 pa507 pg675 py595 pe51 ph63 pn64 pl48 pt351 pr1 qa974 re262 ro40 ru7 rw250 bl590 sh290 kn1869 lc1758 mf590 pm508 vc1784 ws685 sm378 st239 sa966 sn221 rs381 sc248 sl232 sg65 sx1721 sk421 si386 sb677 so252 za27 gs500 kr82 ss211 es34 lk94 sd249 sr597 sj47 sz268 se46 ch41 sy963 tw886 tj992 tz255 th66 tl670 tg228 tk690 to676 tt1868 tn216 tr90 tm993 tc1649 tv688 vi1340 ug256 ua380 ae971 gb44 us1 um1 uy598 uz998 vu678 va39 ve58 vn84 wf681 eh212 ye967 zm260 zw263".split(" ").map((entry) => [entry.slice(0, 2), entry.slice(2)]));
var DIAL_CODES = [...new Set(COUNTRY_DIAL_CODES.values())].sort((a, b) => Number(a) - Number(b));
function defaultDialCode() {
	const region = typeof navigator === "undefined" ? void 0 : navigator.language.split("-")[1]?.toLowerCase();
	const dialCode = region && COUNTRY_DIAL_CODES.get(region);
	return dialCode ? `+${dialCode}` : "+1";
}
function isPlausiblePhone(fullPhone) {
	const digits = fullPhone.replace(/\D/g, "");
	return digits.length >= 7 && digits.length <= 15;
}
var matchesSearch = (code, search) => {
	const normalized = search.replace(/\+/g, "");
	return normalized === "" || code.startsWith(normalized);
};
function DialCodePicker({ value, onChange }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	const search = (0, import_react.useRef)("");
	const handleOpenChange = (next) => {
		if (!next && search.current) {
			const matches = DIAL_CODES.filter((code) => matchesSearch(code, search.current));
			if (matches.length === 1) onChange(`+${matches[0]}`);
			search.current = "";
		}
		setOpen(next);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Popover, {
		open,
		onOpenChange: handleOpenChange,
		modal: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverTrigger, {
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				type: "button",
				variant: "outline",
				role: "combobox",
				"aria-expanded": open,
				"aria-label": "Country code",
				className: "h-10 w-[100px] justify-between px-2.5 font-normal shadow-none",
				children: [value, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronsUpDown, {
					className: "ml-1 h-3.5 w-3.5 shrink-0 opacity-50",
					"aria-hidden": "true"
				})]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverContent, {
			className: "w-[140px] p-0",
			align: "start",
			side: "bottom",
			avoidCollisions: false,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Command$1, {
				filter: (item, text) => matchesSearch(item, text) ? 1 : 0,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommandInput, {
					placeholder: "Search...",
					className: "h-9",
					onValueChange: (text) => {
						search.current = text;
					}
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CommandList, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommandEmpty, { children: "No match" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommandGroup, { children: DIAL_CODES.map((code) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CommandItem, {
					value: code,
					onSelect: () => {
						onChange(`+${code}`);
						search.current = "";
						setOpen(false);
					},
					children: [
						"+",
						code,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
							className: cn("ml-auto h-3.5 w-3.5", value === `+${code}` ? "opacity-100" : "opacity-0"),
							"aria-hidden": "true"
						})
					]
				}, code)) })] })]
			})
		})]
	});
}
function PhoneField({ countryCode, onCountryCodeChange, phoneNumber, onPhoneNumberChange, error, onSubmit }) {
	const [touched, setTouched] = (0, import_react.useState)(false);
	const invalid = touched && phoneNumber.length >= 4 && !isPlausiblePhone(`${countryCode}${phoneNumber}`);
	const message = error ?? (invalid ? "Invalid phone number. Please check the number and try again." : null);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-1.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialCodePicker, {
				value: countryCode,
				onChange: onCountryCodeChange
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
				id: "mfa-phone",
				type: "tel",
				autoComplete: "tel-national",
				autoFocus: true,
				value: phoneNumber,
				maxLength: 15,
				placeholder: "5551234567",
				"aria-invalid": Boolean(message),
				onChange: (e) => {
					onPhoneNumberChange(e.target.value.replace(/\D/g, ""));
					setTouched(true);
				},
				onKeyDown: (e) => {
					if (e.key === "Enter" && onSubmit) {
						e.preventDefault();
						onSubmit();
					}
				},
				className: cn("h-10 flex-1", message && "border-destructive focus-visible:ring-destructive")
			})]
		}), message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-destructive",
			children: message
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted-foreground",
			children: "Standard message and data rates may apply."
		})]
	});
}
function CopyKeyButton({ text, wide = false }) {
	const [copied, setCopied] = (0, import_react.useState)(false);
	const copy = async () => {
		await navigator.clipboard.writeText(text.replace(/\s/g, ""));
		setCopied(true);
		setTimeout(() => setCopied(false), 2e3);
	};
	if (wide) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
		type: "button",
		variant: "outline",
		className: "w-full h-11",
		onClick: copy,
		children: copied ? "Copied" : "Copy key"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick: copy,
		title: "Copy to clipboard",
		"aria-label": "Copy to clipboard",
		className: "inline-flex items-center justify-center rounded-md p-2 text-muted-foreground hover:text-foreground hover:bg-muted",
		children: copied ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
			className: "w-4 h-4",
			"aria-hidden": "true"
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, {
			className: "w-4 h-4",
			"aria-hidden": "true"
		})
	});
}
function MfaNotice({ error, signInPath = "/login" }) {
	if (!error) return null;
	const returnTo = safeReturnTo();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "alert",
		className: "mb-4 p-3 rounded-lg bg-destructive/10 text-destructive text-sm text-center",
		children: error.mustSignInAgain ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			"Your sign-in expired.",
			" ",
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: signInPath + (returnTo !== "/" ? "?returnTo=" + encodeURIComponent(returnTo) : ""),
				className: "font-medium underline",
				children: "Sign in again"
			})
		] }) : error.message || "Verification failed. Please try again."
	});
}
function RememberDevice({ checked, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "flex items-center justify-center gap-2 text-sm text-muted-foreground",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			type: "checkbox",
			className: "h-4 w-4 accent-primary",
			checked,
			onChange: (e) => onChange(e.target.checked)
		}), "Remember this device for 30 days"]
	});
}
function formatWait(seconds) {
	return seconds >= 60 ? `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}` : `${seconds}s`;
}
function useCooldown() {
	const [left, setLeft] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		if (left <= 0) return void 0;
		const timer = setTimeout(() => setLeft(left - 1), 1e3);
		return () => clearTimeout(timer);
	}, [left]);
	return [left, setLeft];
}
function isTouchDevice() {
	return typeof window !== "undefined" && window.matchMedia?.("(pointer: coarse)").matches;
}
export { CodeField, CopyKeyButton, INVALID_PHONE, InputOTP, InputOTPGroup, InputOTPSlot, MfaHeader, MfaNotice, MfaScreen, PhoneField, RememberDevice, ResendLine, defaultDialCode, isPlausiblePhone, isTouchDevice, useAppInfo, useCooldown };
