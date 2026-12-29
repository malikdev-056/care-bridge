import { __toESM } from "../../_runtime.mjs";
import { require_react, require_react_dom } from "../react+react-dom.mjs";
import { require_jsx_runtime } from "../react.mjs";
import { useComposedRefs } from "./react-collection+[...].mjs";
import { canUseDOM, createContextScope, useLayoutEffect2 } from "./react-collection+[2...].mjs";
import { Primitive, dispatchDiscreteCustomEvent } from "../radix-ui__react-primitive.mjs";
import { __assign, __rest, __spreadArray } from "tslib";
// node_modules/@radix-ui/utils/dist/dom.mjs
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var __defProp$12 = Object.defineProperty;
var __name$12 = (target, value) => __defProp$12(target, "name", {
	value,
	configurable: true
});
function composeEventHandlers(originalEventHandler, ourEventHandler, { checkForDefaultPrevented = true } = {}) {
	return /* @__PURE__ */ __name$12(function handleEvent(event) {
		originalEventHandler?.(event);
		if (checkForDefaultPrevented === false || !event || !event.defaultPrevented) return ourEventHandler?.(event);
	}, "handleEvent");
}
__name$12(composeEventHandlers, "composeEventHandlers");
function isDocument(node) {
	return node.nodeType === Node.DOCUMENT_NODE;
}
__name$12(isDocument, "isDocument");
function getOwnerWindow(element) {
	if (!canUseDOM) throw new Error("Cannot access window outside of the DOM");
	return getOwnerDocument(element).defaultView ?? window;
}
__name$12(getOwnerWindow, "getOwnerWindow");
function getOwnerDocument(element) {
	if (!canUseDOM) throw new Error("Cannot access document outside of the DOM");
	if (element && isDocument(element)) return element;
	return element?.ownerDocument ?? document;
}
__name$12(getOwnerDocument, "getOwnerDocument");
function getActiveElement(node, activeDescendant = false) {
	const { activeElement } = getOwnerDocument(node);
	if (!activeElement?.nodeName) return null;
	if (isFrame(activeElement) && activeElement.contentDocument) return getActiveElement(activeElement.contentDocument.body, activeDescendant);
	if (activeDescendant) {
		const id = activeElement.getAttribute("aria-activedescendant");
		if (id) {
			const element = getOwnerDocument(activeElement).getElementById(id);
			if (element) return element;
		}
	}
	return activeElement;
}
__name$12(getActiveElement, "getActiveElement");
function isDocumentOrShadowRoot(node) {
	return node.nodeType === Node.DOCUMENT_NODE || node.nodeType === Node.DOCUMENT_FRAGMENT_NODE && "activeElement" in node;
}
__name$12(isDocumentOrShadowRoot, "isDocumentOrShadowRoot");
function getRootActiveElement(node) {
	const ownerDocument = getOwnerDocument(node);
	const rootNode = node.getRootNode();
	if (isDocumentOrShadowRoot(rootNode)) return rootNode.activeElement ?? ownerDocument.activeElement;
	return ownerDocument.activeElement;
}
__name$12(getRootActiveElement, "getRootActiveElement");
function isFrame(element) {
	return element.tagName === "IFRAME";
}
__name$12(isFrame, "isFrame");
function getTabbableCandidates(container, { acceptNode, position } = {}) {
	const nodes = [];
	const document2 = getOwnerDocument(container);
	const isUntabbableRadio = createUntabbableRadioCheck();
	const walker = document2.createTreeWalker(container, NodeFilter.SHOW_ELEMENT, { acceptNode: /* @__PURE__ */ __name$12((node) => {
		if (node === position) return NodeFilter.FILTER_ACCEPT;
		return acceptNode ? acceptNode(node) : isTabbableCandidate(node) && !isUntabbableRadio(node) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
	}, "acceptNode") });
	while (walker.nextNode()) nodes.push(walker.currentNode);
	return nodes;
}
__name$12(getTabbableCandidates, "getTabbableCandidates");
function getNextTabbableCandidates(candidates, element) {
	const nextCandidates = candidates.slice(candidates.findIndex((candidate) => candidate === element) + 1);
	if (!element || !isRadioInputElement(element)) return nextCandidates;
	return nextCandidates.filter((candidate) => !isRadioInputElement(candidate) || candidate.checked || !isInSameRadioGroup(candidate, element));
}
__name$12(getNextTabbableCandidates, "getNextTabbableCandidates");
function createUntabbableRadioCheck() {
	const skippedRadios = /* @__PURE__ */ new Set();
	const visitedRadios = /* @__PURE__ */ new Set();
	return /* @__PURE__ */ __name$12(function isUntabbableRadio(element) {
		if (isRadioInputElement(element) && !visitedRadios.has(element)) {
			const radioGroup = getRadioGroup(element);
			const checkedRadio = radioGroup.find((radio) => radio.checked && isTabbableCandidate(radio) && isVisible(radio) && !radio.closest("[inert]"));
			for (const radio of radioGroup) {
				visitedRadios.add(radio);
				if (checkedRadio && radio !== checkedRadio) skippedRadios.add(radio);
			}
		}
		return skippedRadios.has(element);
	}, "isUntabbableRadio");
}
__name$12(createUntabbableRadioCheck, "createUntabbableRadioCheck");
function isInSameRadioGroup(element, otherElement) {
	if (!isRadioInputElement(element) || !isRadioInputElement(otherElement)) return false;
	if (element === otherElement) return true;
	return element.name !== "" && element.name === otherElement.name && element.form === otherElement.form && element.getRootNode() === otherElement.getRootNode();
}
__name$12(isInSameRadioGroup, "isInSameRadioGroup");
function getRadioGroup(radio) {
	if (!radio.name) return [radio];
	const rootNode = radio.getRootNode();
	return Array.from(rootNode.querySelectorAll("input[type=\"radio\"]")).filter((otherRadio) => isInSameRadioGroup(otherRadio, radio));
}
__name$12(getRadioGroup, "getRadioGroup");
function isNode(target) {
	return target != null && typeof target.nodeType === "number";
}
__name$12(isNode, "isNode");
function isShadowRoot(node) {
	return node.nodeType === Node.DOCUMENT_FRAGMENT_NODE && "host" in node;
}
__name$12(isShadowRoot, "isShadowRoot");
function isDOMElement(node) {
	return node.nodeType === Node.ELEMENT_NODE;
}
__name$12(isDOMElement, "isDOMElement");
function isHTMLElement(element) {
	return "offsetParent" in element;
}
__name$12(isHTMLElement, "isHTMLElement");
function isSVGElement(element) {
	return "ownerSVGElement" in element;
}
__name$12(isSVGElement, "isSVGElement");
function isHTMLOrSVGElement(element) {
	return "offsetParent" in element || "ownerSVGElement" in element;
}
__name$12(isHTMLOrSVGElement, "isHTMLOrSVGElement");
function isFormElement(element) {
	return element?.tagName === "FORM";
}
__name$12(isFormElement, "isFormElement");
function addFormResetListener(form, onReset) {
	const ownerWindow = getOwnerWindow(form);
	let pendingReset = null;
	const handleReset = /* @__PURE__ */ __name$12((event) => {
		pendingReset?.settle();
		const eventPath = event.composedPath();
		const lastTarget = eventPath[eventPath.length - 1];
		const discard = /* @__PURE__ */ __name$12(() => {
			pendingReset = null;
			lastTarget?.removeEventListener("reset", handlePathEnd);
			ownerWindow.clearTimeout(timerId);
		}, "discard");
		const settle = /* @__PURE__ */ __name$12(() => {
			discard();
			if (!event.defaultPrevented) onReset(event);
		}, "settle");
		const handlePathEnd = /* @__PURE__ */ __name$12((endEvent) => {
			if (endEvent === event) settle();
		}, "handlePathEnd");
		lastTarget?.addEventListener("reset", handlePathEnd);
		const timerId = ownerWindow.setTimeout(settle);
		pendingReset = {
			settle,
			discard
		};
	}, "handleReset");
	form.addEventListener("reset", handleReset);
	return () => {
		form.removeEventListener("reset", handleReset);
		pendingReset?.discard();
	};
}
__name$12(addFormResetListener, "addFormResetListener");
function isInputElement(element) {
	return element.tagName === "INPUT";
}
__name$12(isInputElement, "isInputElement");
function isRadioInputElement(element) {
	return element.tagName === "INPUT" && element.type === "radio";
}
__name$12(isRadioInputElement, "isRadioInputElement");
function isFieldsetDisabled(element) {
	return getFieldsets(element).some((fieldset) => fieldset.disabled);
}
__name$12(isFieldsetDisabled, "isFieldsetDisabled");
function getFieldsets(element) {
	const fieldsets = [];
	let fieldset = element?.closest("fieldset");
	while (fieldset) {
		if (!Array.from(fieldset.children).find((child) => child.tagName === "LEGEND")?.contains(element)) fieldsets.push(fieldset);
		fieldset = fieldset.parentElement?.closest("fieldset");
	}
	return fieldsets;
}
__name$12(getFieldsets, "getFieldsets");
function isTabbableCandidate(element) {
	const isHiddenInput = isInputElement(element) && element.type === "hidden";
	if (element.disabled || element.matches(":disabled") || element.hidden || isHiddenInput) return false;
	return element.tabIndex >= 0;
}
__name$12(isTabbableCandidate, "isTabbableCandidate");
function getTabbableEdges(container) {
	const candidates = getTabbableCandidates(container);
	return [findVisible(candidates, container), findVisible(candidates.reverse(), container)];
}
__name$12(getTabbableEdges, "getTabbableEdges");
function findVisible(elements, container) {
	const canUseCheckVisibility = typeof container.checkVisibility === "function" && container.checkVisibility({ checkVisibilityCSS: true });
	for (const element of elements) if (!(canUseCheckVisibility ? !element.checkVisibility({ checkVisibilityCSS: true }) : isHidden(element, { upTo: container }))) return element;
}
__name$12(findVisible, "findVisible");
function isVisible(element) {
	return element.checkVisibility?.({ checkVisibilityCSS: true }) ?? !isHidden(element, {});
}
__name$12(isVisible, "isVisible");
function isHidden(node, { upTo }) {
	const ownerWindow = getOwnerWindow(node);
	if (ownerWindow.getComputedStyle(node).visibility === "hidden") return true;
	while (node) {
		if (upTo !== void 0 && node === upTo) return false;
		if (ownerWindow.getComputedStyle(node).display === "none") return true;
		node = node.parentElement;
	}
	return false;
}
__name$12(isHidden, "isHidden");
function getRadixDataAttributes(component, part) {
	return { [`data-radix-${component + "-" + part}`]: "" };
}
__name$12(getRadixDataAttributes, "getRadixDataAttributes");
function queryRadixElement(component, part, element) {
	if (!element) return null;
	return element.querySelector(`[data-radix-${component}-${part}]`);
}
__name$12(queryRadixElement, "queryRadixElement");
function closestRadixElement(component, part, element) {
	if (!element) return null;
	return element.closest(`[data-radix-${component}-${part}]`);
}
__name$12(closestRadixElement, "closestRadixElement");
// node_modules/@radix-ui/utils/dist/warning.mjs
var __defProp$11 = Object.defineProperty;
var __name$11 = (target, value) => __defProp$11(target, "name", {
	value,
	configurable: true
});
function warning(condition, message) {}
__name$11(warning, "warning");
// node_modules/@radix-ui/react-use-effect-event/dist/index.mjs
var __defProp$10 = Object.defineProperty;
var __name$10 = (target, value) => __defProp$10(target, "name", {
	value,
	configurable: true
});
var useReactEffectEvent = import_react[" useEffectEvent ".trim().toString()];
var useReactInsertionEffect$1 = import_react[" useInsertionEffect ".trim().toString()];
function useEffectEvent(callback) {
	if (typeof useReactEffectEvent === "function") return useReactEffectEvent(callback);
	const ref = import_react.useRef(() => {
		throw new Error("Cannot call an event handler while rendering.");
	});
	if (typeof useReactInsertionEffect$1 === "function") useReactInsertionEffect$1(() => {
		ref.current = callback;
	});
	else useLayoutEffect2(() => {
		ref.current = callback;
	});
	return import_react.useMemo(() => ((...args) => ref.current?.(...args)), []);
}
__name$10(useEffectEvent, "useEffectEvent");
// node_modules/@radix-ui/react-use-controllable-state/dist/index.mjs
var __defProp$9 = Object.defineProperty;
var __name$9 = (target, value) => __defProp$9(target, "name", {
	value,
	configurable: true
});
var useInsertionEffect = import_react[" useInsertionEffect ".trim().toString()] || useLayoutEffect2;
function useControllableState({ prop, defaultProp, onChange = /* @__PURE__ */ __name$9(() => {}, "onChange"), caller }) {
	const [uncontrolledProp, setUncontrolledProp, onChangeRef] = useUncontrolledState({
		defaultProp,
		onChange
	});
	const isControlled = prop !== void 0;
	return [isControlled ? prop : uncontrolledProp, import_react.useCallback((nextValue) => {
		if (isControlled) {
			const value2 = isFunction(nextValue) ? nextValue(prop) : nextValue;
			if (value2 !== prop) onChangeRef.current?.(value2);
		} else setUncontrolledProp(nextValue);
	}, [
		isControlled,
		prop,
		setUncontrolledProp,
		onChangeRef
	])];
}
__name$9(useControllableState, "useControllableState");
function useUncontrolledState({ defaultProp, onChange }) {
	const [value, setValue] = import_react.useState(defaultProp);
	const prevValueRef = import_react.useRef(value);
	const onChangeRef = import_react.useRef(onChange);
	useInsertionEffect(() => {
		onChangeRef.current = onChange;
	}, [onChange]);
	import_react.useEffect(() => {
		if (prevValueRef.current !== value) {
			onChangeRef.current?.(value);
			prevValueRef.current = value;
		}
	}, [value, prevValueRef]);
	return [
		value,
		setValue,
		onChangeRef
	];
}
__name$9(useUncontrolledState, "useUncontrolledState");
function isFunction(value) {
	return typeof value === "function";
}
__name$9(isFunction, "isFunction");
var SYNC_STATE = Symbol("RADIX:SYNC_STATE");
function useControllableStateReducer(reducer, userArgs, initialArg, init) {
	const { prop: controlledState, defaultProp, onChange: onChangeProp, caller } = userArgs;
	const isControlled = controlledState !== void 0;
	const onChange = useEffectEvent(onChangeProp);
	const args = [{
		...initialArg,
		state: defaultProp
	}];
	if (init) args.push(init);
	const [internalState, dispatch] = import_react.useReducer((state2, action) => {
		if (action.type === SYNC_STATE) return {
			...state2,
			state: action.state
		};
		const next = reducer(state2, action);
		if (isControlled && !Object.is(next.state, state2.state)) onChange(next.state);
		return next;
	}, ...args);
	const uncontrolledState = internalState.state;
	const prevValueRef = import_react.useRef(uncontrolledState);
	import_react.useEffect(() => {
		if (prevValueRef.current !== uncontrolledState) {
			prevValueRef.current = uncontrolledState;
			if (!isControlled) onChange(uncontrolledState);
		}
	}, [
		uncontrolledState,
		prevValueRef,
		isControlled
	]);
	const state = import_react.useMemo(() => {
		if (controlledState !== void 0) return {
			...internalState,
			state: controlledState
		};
		return internalState;
	}, [internalState, controlledState]);
	import_react.useEffect(() => {
		if (isControlled && !Object.is(controlledState, internalState.state)) dispatch({
			type: SYNC_STATE,
			state: controlledState
		});
	}, [
		controlledState,
		internalState.state,
		isControlled
	]);
	return [state, dispatch];
}
__name$9(useControllableStateReducer, "useControllableStateReducer");
// node_modules/@radix-ui/utils/dist/array.mjs
var import_jsx_runtime = require_jsx_runtime();
var __defProp$8 = Object.defineProperty;
var __name$8 = (target, value) => __defProp$8(target, "name", {
	value,
	configurable: true
});
function arrayRemove(array, item) {
	const copy = [...array];
	const index = copy.indexOf(item);
	if (index !== -1) copy.splice(index, 1);
	return copy;
}
__name$8(arrayRemove, "arrayRemove");
function arrayInsert(array, item, index) {
	return [
		...array.slice(0, index),
		item,
		...array.slice(index)
	];
}
__name$8(arrayInsert, "arrayInsert");
function wrapArray(array, index) {
	if (!Number.isInteger(index) || index < 0) return [...array];
	return array.map((_, r) => array[(index + r) % array.length]);
}
__name$8(wrapArray, "wrapArray");
// node_modules/@radix-ui/react-use-callback-ref/dist/index.mjs
var __defProp$7 = Object.defineProperty;
var __name$7 = (target, value) => __defProp$7(target, "name", {
	value,
	configurable: true
});
var useReactInsertionEffect = import_react[" useInsertionEffect ".trim().toString()];
function useCallbackRef$1(callback) {
	const callbackRef = import_react.useRef(callback);
	if (typeof useReactInsertionEffect === "function") useReactInsertionEffect(() => {
		callbackRef.current = callback;
	});
	else useLayoutEffect2(() => {
		callbackRef.current = callback;
	});
	return import_react.useMemo(() => ((...args) => callbackRef.current?.(...args)), []);
}
__name$7(useCallbackRef$1, "useCallbackRef");
// node_modules/@radix-ui/react-dismissable-layer/dist/index.mjs
var __defProp$6 = Object.defineProperty;
var __name$6 = (target, value) => __defProp$6(target, "name", {
	value,
	configurable: true
});
var [createDismissableLayerProviderContext, createDismissableLayerScope] = createContextScope("DismissableLayer");
var [DismissableLayerProviderContextProvider, useDismissableLayerProviderContext] = createDismissableLayerProviderContext("DismissableLayerProvider", { onInertElementsAdded: /* @__PURE__ */ __name$6(() => void 0, "onInertElementsAdded") });
var CONTEXT_UPDATE = "dismissableLayer.update";
var POINTER_DOWN_OUTSIDE = "dismissableLayer.pointerDownOutside";
var FOCUS_OUTSIDE = "dismissableLayer.focusOutside";
var originalBodyPointerEvents;
var DismissableLayerContext = import_react.createContext({
	layers: /* @__PURE__ */ new Set(),
	layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
	branches: /* @__PURE__ */ new Set(),
	inertCallbacks: /* @__PURE__ */ new Map(),
	dismissableSurfaces: /* @__PURE__ */ new Set(),
	parentLayerRefs: /* @__PURE__ */ new WeakMap()
});
var ParentLayerContext = import_react.createContext(null);
var bodyPointerEventsObserver = null;
var DismissableLayer = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name$6(function DismissableLayer2(props, forwardedRef) {
	const { disableOutsidePointerEvents = false, deferPointerDownOutside = false, onEscapeKeyDown, onPointerDownOutside, onFocusOutside, onInteractOutside, onDismiss, __scopeDismissableLayer, ...layerProps } = props;
	const context = import_react.useContext(DismissableLayerContext);
	const parentLayerRef = import_react.useContext(ParentLayerContext);
	const [node, setNode] = import_react.useState(null);
	const nodeRef = import_react.useRef(null);
	const ownerDocument = canUseDOM ? getOwnerDocument(node) : void 0;
	const [, force] = import_react.useState({});
	const composedRefs = useComposedRefs(forwardedRef, setNode, nodeRef);
	const layers = Array.from(context.layers);
	const highestLayerWithOutsidePointerEventsDisabledIndex = Math.max(-1, ...Array.from(context.layersWithOutsidePointerEventsDisabled, (layer) => layers.indexOf(layer)));
	const index = node ? layers.indexOf(node) : -1;
	const isBodyPointerEventsDisabled = context.layersWithOutsidePointerEventsDisabled.size > 0 || disableOutsidePointerEvents;
	const isPointerEventsEnabled = index >= highestLayerWithOutsidePointerEventsDisabledIndex;
	const isDeferredPointerDownOutsideRef = import_react.useRef(false);
	const pointerDownOutside = usePointerDownOutside((event) => {
		onPointerDownOutside?.(event);
		onInteractOutside?.(event);
		if (!event.defaultPrevented) onDismiss?.();
	}, {
		ownerDocument,
		deferPointerDownOutside,
		isDeferredPointerDownOutsideRef,
		dismissableSurfaces: context.dismissableSurfaces,
		shouldHandlePointerDownOutside: import_react.useCallback((event) => {
			if (!isNode(event.composedPath()[0] ?? event.target)) return false;
			const isPointerDownOnBranch = [...context.branches].some((branch) => isEventWithinElement(event, branch));
			return isPointerEventsEnabled && !isPointerDownOnBranch;
		}, [context.branches, isPointerEventsEnabled])
	});
	const isMountingRef = import_react.useRef(true);
	import_react.useEffect(() => {
		isMountingRef.current = true;
		const timerId = window.setTimeout(() => {
			isMountingRef.current = false;
		}, 0);
		return () => window.clearTimeout(timerId);
	}, []);
	const focusOutside = useFocusOutside((event) => {
		if (isDeferredPointerDownOutsideRef.current) return;
		const target = event.target;
		if ([...context.branches].some((branch) => branch.contains(target))) return;
		if (isMountingRef.current && isInsideAncestorLayer(context.parentLayerRefs, parentLayerRef, target)) return;
		onFocusOutside?.(event);
		onInteractOutside?.(event);
		if (!event.defaultPrevented) onDismiss?.();
	}, ownerDocument);
	const handleKeyDown = useCallbackRef$1((event) => {
		if (event.key !== "Escape") return;
		if (event.isComposing || event.keyCode === 229) return;
		const activeLayers = Array.from(context.layers);
		if (!(node != null && activeLayers[activeLayers.length - 1] === node)) return;
		onEscapeKeyDown?.(event);
		if (!event.defaultPrevented && onDismiss) {
			event.preventDefault();
			onDismiss();
		}
	});
	import_react.useEffect(() => {
		if (!node || !ownerDocument) return;
		ownerDocument.addEventListener("keydown", handleKeyDown, { capture: true });
		return () => ownerDocument.removeEventListener("keydown", handleKeyDown, { capture: true });
	}, [
		ownerDocument,
		node,
		handleKeyDown
	]);
	const { onInertElementsAdded } = useDismissableLayerProviderContext("DismissableLayer", __scopeDismissableLayer);
	import_react.useEffect(() => {
		if (!node || !ownerDocument) return;
		if (disableOutsidePointerEvents) {
			if (context.layersWithOutsidePointerEventsDisabled.size === 0) {
				originalBodyPointerEvents = ownerDocument.body.style.pointerEvents;
				ownerDocument.body.style.pointerEvents = "none";
				bodyPointerEventsObserver = observeBodyPointerEvents(ownerDocument, context);
			}
			context.layersWithOutsidePointerEventsDisabled.add(node);
			context.inertCallbacks.set(node, onInertElementsAdded);
		}
		addLayer(context, node, parentLayerRef);
		dispatchUpdate();
		return () => {
			if (disableOutsidePointerEvents) {
				context.layersWithOutsidePointerEventsDisabled.delete(node);
				context.inertCallbacks.delete(node);
				if (context.layersWithOutsidePointerEventsDisabled.size === 0) {
					ownerDocument.body.style.pointerEvents = originalBodyPointerEvents;
					bodyPointerEventsObserver?.disconnect();
					bodyPointerEventsObserver = null;
				}
			}
		};
	}, [
		node,
		ownerDocument,
		disableOutsidePointerEvents,
		context,
		parentLayerRef,
		onInertElementsAdded
	]);
	import_react.useEffect(() => {
		return () => {
			if (!node) return;
			context.layers.delete(node);
			context.layersWithOutsidePointerEventsDisabled.delete(node);
			context.parentLayerRefs.delete(node);
			context.inertCallbacks.delete(node);
			dispatchUpdate();
		};
	}, [node, context]);
	import_react.useEffect(() => {
		const handleUpdate = /* @__PURE__ */ __name$6(() => force({}), "handleUpdate");
		document.addEventListener(CONTEXT_UPDATE, handleUpdate);
		return () => {
			document.removeEventListener(CONTEXT_UPDATE, handleUpdate);
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ParentLayerContext.Provider, {
		value: nodeRef,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primitive.div, {
			...layerProps,
			ref: composedRefs,
			style: {
				pointerEvents: isBodyPointerEventsDisabled ? isPointerEventsEnabled ? "auto" : "none" : void 0,
				...props.style
			},
			onFocusCapture: composeEventHandlers(props.onFocusCapture, focusOutside.onFocusCapture),
			onBlurCapture: composeEventHandlers(props.onBlurCapture, focusOutside.onBlurCapture),
			onPointerDownCapture: composeEventHandlers(props.onPointerDownCapture, pointerDownOutside.onPointerDownCapture)
		})
	});
}, "DismissableLayer"));
function addLayer(context, layer, parentLayerRef) {
	if (parentLayerRef) context.parentLayerRefs.set(layer, parentLayerRef);
	if (context.layers.has(layer)) return;
	const layers = [...context.layers];
	const firstNestedLayerIndex = layers.findIndex((otherLayer) => isNestedLayer(context.parentLayerRefs, otherLayer, layer));
	if (firstNestedLayerIndex === -1) {
		context.layers.add(layer);
		return;
	}
	layers.splice(firstNestedLayerIndex, 0, layer);
	context.layers.clear();
	for (const orderedLayer of layers) context.layers.add(orderedLayer);
}
__name$6(addLayer, "addLayer");
function isInsideAncestorLayer(parentLayerRefs, parentLayerRef, target) {
	let ancestorLayer = parentLayerRef?.current;
	while (ancestorLayer) {
		if (ancestorLayer.contains(target)) return true;
		ancestorLayer = parentLayerRefs.get(ancestorLayer)?.current;
	}
	return false;
}
__name$6(isInsideAncestorLayer, "isInsideAncestorLayer");
function isNestedLayer(parentLayerRefs, layer, ancestorLayer) {
	let parentLayer = parentLayerRefs.get(layer)?.current;
	while (parentLayer) {
		if (parentLayer === ancestorLayer) return true;
		parentLayer = parentLayerRefs.get(parentLayer)?.current;
	}
	return false;
}
__name$6(isNestedLayer, "isNestedLayer");
var DismissableLayerBranch = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name$6(function DismissableLayerBranch2(props, forwardedRef) {
	const context = import_react.useContext(DismissableLayerContext);
	const ref = import_react.useRef(null);
	const composedRefs = useComposedRefs(forwardedRef, ref);
	import_react.useEffect(() => {
		const node = ref.current;
		if (node) {
			context.branches.add(node);
			return () => {
				context.branches.delete(node);
			};
		}
	}, [context.branches]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primitive.div, {
		...props,
		ref: composedRefs
	});
}, "DismissableLayerBranch"));
var NOOP_CLICK_LISTENER_FOR_IOS_SAFARI_TAPS = /* @__PURE__ */ __name$6(() => {}, "NOOP_CLICK_LISTENER_FOR_IOS_SAFARI_TAPS");
function useDismissableLayerSurface() {
	const context = import_react.useContext(DismissableLayerContext);
	const [node, setNode] = import_react.useState(null);
	import_react.useEffect(() => {
		if (!node) return;
		context.dismissableSurfaces.add(node);
		node.addEventListener("click", NOOP_CLICK_LISTENER_FOR_IOS_SAFARI_TAPS);
		return () => {
			context.dismissableSurfaces.delete(node);
			node.removeEventListener("click", NOOP_CLICK_LISTENER_FOR_IOS_SAFARI_TAPS);
		};
	}, [node, context.dismissableSurfaces]);
	return setNode;
}
__name$6(useDismissableLayerSurface, "useDismissableLayerSurface");
var IS_TRUE = /* @__PURE__ */ __name$6(() => true, "IS_TRUE");
function usePointerDownOutside(onPointerDownOutside, args) {
	const { ownerDocument: ownerDocumentProp, deferPointerDownOutside = false, isDeferredPointerDownOutsideRef, dismissableSurfaces, shouldHandlePointerDownOutside = IS_TRUE } = args;
	const handlePointerDownOutside = useCallbackRef$1(onPointerDownOutside);
	const isPointerInsideReactTreeRef = import_react.useRef(false);
	const isPointerDownOutsideRef = import_react.useRef(false);
	const interceptedOutsideInteractionEventsRef = import_react.useRef(/* @__PURE__ */ new Map());
	const handleClickRef = import_react.useRef((_event) => {});
	import_react.useEffect(() => {
		const ownerDocument = ownerDocumentProp ?? getOwnerDocument(null);
		let isListening = true;
		let outsidePointerId = null;
		const timers = /* @__PURE__ */ new Set();
		function resetOutsideInteraction() {
			outsidePointerId = null;
			isPointerDownOutsideRef.current = false;
			isDeferredPointerDownOutsideRef.current = false;
			interceptedOutsideInteractionEventsRef.current.clear();
		}
		__name$6(resetOutsideInteraction, "resetOutsideInteraction");
		function isOutsideInteractionIntercepted() {
			return Array.from(interceptedOutsideInteractionEventsRef.current.values()).some(Boolean);
		}
		__name$6(isOutsideInteractionIntercepted, "isOutsideInteractionIntercepted");
		function handleInteractionCapture(event) {
			if (!isPointerDownOutsideRef.current) return;
			if (![...dismissableSurfaces].some((surface) => isEventWithinElement(event, surface))) interceptedOutsideInteractionEventsRef.current.set(event.type, true);
			if (event.type === "click") {
				const timerId2 = window.setTimeout(() => {
					timers.delete(timerId2);
					if (isPointerDownOutsideRef.current) handleClickRef.current(event);
				}, 0);
				timers.add(timerId2);
			}
		}
		__name$6(handleInteractionCapture, "handleInteractionCapture");
		function handleInteractionBubble(event) {
			if (isPointerDownOutsideRef.current) interceptedOutsideInteractionEventsRef.current.set(event.type, false);
		}
		__name$6(handleInteractionBubble, "handleInteractionBubble");
		const handlePointerDown = /* @__PURE__ */ __name$6((event) => {
			if ((event.composedPath()[0] ?? event.target) && !isPointerInsideReactTreeRef.current) {
				let handleAndDispatchPointerDownOutsideEvent2 = function() {
					ownerDocument.removeEventListener("click", handleClickRef.current);
					const wasOutsideInteractionIntercepted = deferPointerDownOutside && isOutsideInteractionIntercepted();
					resetOutsideInteraction();
					if (!wasOutsideInteractionIntercepted) handleAndDispatchCustomEvent(POINTER_DOWN_OUTSIDE, handlePointerDownOutside, eventDetail, { discrete: true });
				};
				__name$6(handleAndDispatchPointerDownOutsideEvent2, "handleAndDispatchPointerDownOutsideEvent");
				if (!shouldHandlePointerDownOutside(event)) {
					ownerDocument.removeEventListener("click", handleClickRef.current);
					resetOutsideInteraction();
					isPointerInsideReactTreeRef.current = false;
					return;
				}
				const eventDetail = { originalEvent: event };
				const shouldDefer = event.pointerType === "touch" || event.button === 0 && (deferPointerDownOutside || event.pointerType === "pen");
				outsidePointerId = event.pointerId;
				isPointerDownOutsideRef.current = true;
				isDeferredPointerDownOutsideRef.current = shouldDefer;
				interceptedOutsideInteractionEventsRef.current.clear();
				if (!shouldDefer) handleAndDispatchPointerDownOutsideEvent2();
				else {
					ownerDocument.removeEventListener("click", handleClickRef.current);
					handleClickRef.current = (event2) => {
						if (event2.isTrusted) {
							handleAndDispatchPointerDownOutsideEvent2();
							return;
						}
						queueMicrotask(() => {
							if (isListening && isPointerDownOutsideRef.current) handleAndDispatchPointerDownOutsideEvent2();
						});
					};
					ownerDocument.addEventListener("click", handleClickRef.current, { once: true });
				}
			} else {
				ownerDocument.removeEventListener("click", handleClickRef.current);
				resetOutsideInteraction();
			}
			isPointerInsideReactTreeRef.current = false;
		}, "handlePointerDown");
		const handlePointerCancel = /* @__PURE__ */ __name$6((event) => {
			if (!isPointerDownOutsideRef.current || event.pointerId !== outsidePointerId) return;
			ownerDocument.removeEventListener("click", handleClickRef.current);
			resetOutsideInteraction();
		}, "handlePointerCancel");
		ownerDocument.addEventListener("pointercancel", handlePointerCancel, true);
		const outsideInteractionEvents = [
			"pointerup",
			"mousedown",
			"mouseup",
			"touchstart",
			"touchend",
			"click"
		];
		for (const eventName of outsideInteractionEvents) {
			ownerDocument.addEventListener(eventName, handleInteractionCapture, true);
			ownerDocument.addEventListener(eventName, handleInteractionBubble);
		}
		const timerId = window.setTimeout(() => {
			timers.delete(timerId);
			ownerDocument.addEventListener("pointerdown", handlePointerDown);
		}, 0);
		timers.add(timerId);
		return () => {
			isListening = false;
			resetOutsideInteraction();
			for (const timerId2 of timers) window.clearTimeout(timerId2);
			ownerDocument.removeEventListener("pointerdown", handlePointerDown);
			ownerDocument.removeEventListener("pointercancel", handlePointerCancel, true);
			ownerDocument.removeEventListener("click", handleClickRef.current);
			for (const eventName of outsideInteractionEvents) {
				ownerDocument.removeEventListener(eventName, handleInteractionCapture, true);
				ownerDocument.removeEventListener(eventName, handleInteractionBubble);
			}
		};
	}, [
		ownerDocumentProp,
		handlePointerDownOutside,
		deferPointerDownOutside,
		isDeferredPointerDownOutsideRef,
		dismissableSurfaces,
		shouldHandlePointerDownOutside
	]);
	return { onPointerDownCapture: /* @__PURE__ */ __name$6(() => isPointerInsideReactTreeRef.current = true, "onPointerDownCapture") };
}
__name$6(usePointerDownOutside, "usePointerDownOutside");
function useFocusOutside(onFocusOutside, ownerDocumentProp) {
	const handleFocusOutside = useCallbackRef$1(onFocusOutside);
	const isFocusInsideReactTreeRef = import_react.useRef(false);
	const lastFocusedBeforeWindowBlurRef = import_react.useRef(null);
	import_react.useEffect(() => {
		const ownerDocument = ownerDocumentProp ?? getOwnerDocument(null);
		const ownerWindow = getOwnerWindow(ownerDocument);
		let clearLastFocusedTimer;
		const handleFocus = /* @__PURE__ */ __name$6((event) => {
			if (event.target && !isFocusInsideReactTreeRef.current && event.target !== lastFocusedBeforeWindowBlurRef.current) handleAndDispatchCustomEvent(FOCUS_OUTSIDE, handleFocusOutside, { originalEvent: event }, { discrete: false });
		}, "handleFocus");
		ownerDocument.addEventListener("focusin", handleFocus);
		const handleWindowBlur = /* @__PURE__ */ __name$6(() => {
			if (clearLastFocusedTimer !== void 0) {
				ownerWindow.clearTimeout(clearLastFocusedTimer);
				clearLastFocusedTimer = void 0;
			}
			lastFocusedBeforeWindowBlurRef.current = ownerDocument.activeElement;
		}, "handleWindowBlur");
		const handleWindowFocus = /* @__PURE__ */ __name$6(() => {
			if (clearLastFocusedTimer !== void 0) ownerWindow.clearTimeout(clearLastFocusedTimer);
			clearLastFocusedTimer = ownerWindow.setTimeout(() => {
				lastFocusedBeforeWindowBlurRef.current = null;
				clearLastFocusedTimer = void 0;
			}, 0);
		}, "handleWindowFocus");
		ownerWindow.addEventListener("blur", handleWindowBlur);
		ownerWindow.addEventListener("focus", handleWindowFocus);
		return () => {
			ownerDocument.removeEventListener("focusin", handleFocus);
			ownerWindow.removeEventListener("blur", handleWindowBlur);
			ownerWindow.removeEventListener("focus", handleWindowFocus);
			if (clearLastFocusedTimer !== void 0) ownerWindow.clearTimeout(clearLastFocusedTimer);
			lastFocusedBeforeWindowBlurRef.current = null;
		};
	}, [ownerDocumentProp, handleFocusOutside]);
	return {
		onFocusCapture: /* @__PURE__ */ __name$6(() => isFocusInsideReactTreeRef.current = true, "onFocusCapture"),
		onBlurCapture: /* @__PURE__ */ __name$6(() => isFocusInsideReactTreeRef.current = false, "onBlurCapture")
	};
}
__name$6(useFocusOutside, "useFocusOutside");
function isEventWithinElement(event, element) {
	const path = event.composedPath();
	if (path.length > 0) return path.includes(element);
	return isNode(event.target) && element.contains(event.target);
}
__name$6(isEventWithinElement, "isEventWithinElement");
function dispatchUpdate() {
	const event = new CustomEvent(CONTEXT_UPDATE);
	document.dispatchEvent(event);
}
__name$6(dispatchUpdate, "dispatchUpdate");
function handleAndDispatchCustomEvent(name, handler, detail, { discrete }) {
	const target = detail.originalEvent.target;
	const event = new CustomEvent(name, {
		bubbles: false,
		cancelable: true,
		detail
	});
	if (handler) target.addEventListener(name, handler, { once: true });
	if (discrete) dispatchDiscreteCustomEvent(target, event);
	else target.dispatchEvent(event);
}
__name$6(handleAndDispatchCustomEvent, "handleAndDispatchCustomEvent");
function observeBodyPointerEvents(ownerDocument, context) {
	const body = ownerDocument.body;
	const observer = new MutationObserver((mutations) => {
		const addedNodes = /* @__PURE__ */ new Set();
		for (const mutation of mutations) for (const addedNode of mutation.addedNodes) if (isAnyElement(addedNode) && isStylableElement(addedNode) && (addedNode.style.pointerEvents === "" || addedNode.style.pointerEvents === "inherit")) addedNodes.add(addedNode);
		if (addedNodes.size === 0) return;
		const disabledLayers = [...context.layers].filter((layer) => context.layersWithOutsidePointerEventsDisabled.has(layer));
		const topLayer = disabledLayers[disabledLayers.length - 1];
		(topLayer ? context.inertCallbacks.get(topLayer) : void 0)?.(addedNodes);
	});
	observer.observe(body, { childList: true });
	return observer;
}
__name$6(observeBodyPointerEvents, "observeBodyPointerEvents");
function isAnyElement(node) {
	const view = node.ownerDocument?.defaultView;
	return view ? node instanceof view.Element : node instanceof Element;
}
__name$6(isAnyElement, "isAnyElement");
function isStylableElement(node) {
	return "style" in node && node.style != null && typeof node.style === "object";
}
__name$6(isStylableElement, "isStylableElement");
// node_modules/@radix-ui/react-focus-guards/dist/index.mjs
var __defProp$5 = Object.defineProperty;
var __name$5 = (target, value) => __defProp$5(target, "name", {
	value,
	configurable: true
});
var guardsByDocument = /* @__PURE__ */ new WeakMap();
function FocusGuards(props) {
	useFocusGuards();
	return props.children;
}
__name$5(FocusGuards, "FocusGuards");
function useFocusGuards(ownerDocument) {
	import_react.useEffect(() => {
		if (ownerDocument === null) return;
		const doc = getOwnerDocument(ownerDocument);
		if (!doc.body) return;
		let entry = guardsByDocument.get(doc);
		if (!entry) {
			entry = {
				count: 0,
				start: createFocusGuard(doc),
				end: createFocusGuard(doc)
			};
			guardsByDocument.set(doc, entry);
		}
		const { start, end } = entry;
		if (doc.body.firstElementChild !== start) doc.body.insertAdjacentElement("afterbegin", start);
		if (doc.body.lastElementChild !== end) doc.body.insertAdjacentElement("beforeend", end);
		entry.count++;
		return () => {
			if (entry.count === 1) {
				entry.start.remove();
				entry.end.remove();
				guardsByDocument.delete(doc);
			}
			entry.count = Math.max(0, entry.count - 1);
		};
	}, [ownerDocument]);
}
__name$5(useFocusGuards, "useFocusGuards");
function createFocusGuard(ownerDocument) {
	const element = ownerDocument.createElement("span");
	element.setAttribute("data-radix-focus-guard", "");
	element.tabIndex = 0;
	element.style.outline = "none";
	element.style.opacity = "0";
	element.style.position = "fixed";
	element.style.pointerEvents = "none";
	return element;
}
__name$5(createFocusGuard, "createFocusGuard");
// node_modules/@radix-ui/react-focus-scope/dist/index.mjs
var __defProp$4 = Object.defineProperty;
var __name$4 = (target, value) => __defProp$4(target, "name", {
	value,
	configurable: true
});
var AUTOFOCUS_ON_MOUNT = "focusScope.autoFocusOnMount";
var AUTOFOCUS_ON_UNMOUNT = "focusScope.autoFocusOnUnmount";
var EVENT_OPTIONS = {
	bubbles: false,
	cancelable: true
};
var ParentFocusScopeContext = import_react.createContext(null);
ParentFocusScopeContext.displayName = "ParentFocusScopeContext";
var TabBoundaryContext = import_react.createContext(null);
TabBoundaryContext.displayName = "FocusScopeTabBoundaryContext";
var FocusScope = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name$4(function FocusScope2(props, forwardedRef) {
	const { loop = false, trapped = false, branches, onMountAutoFocus: onMountAutoFocusProp, onUnmountAutoFocus: onUnmountAutoFocusProp, ...scopeProps } = props;
	const [container, setContainer] = import_react.useState(null);
	const onMountAutoFocus = useCallbackRef$1(onMountAutoFocusProp);
	const onUnmountAutoFocus = useCallbackRef$1(onUnmountAutoFocusProp);
	const lastFocusedElementRef = import_react.useRef(null);
	const unmountTimerRef = import_react.useRef(void 0);
	const composedRefs = useComposedRefs(forwardedRef, setContainer);
	const branchesRef = import_react.useRef(branches);
	import_react.useEffect(() => {
		branchesRef.current = branches;
	});
	const isTargetInScope = import_react.useCallback((target) => {
		if (!target) return false;
		if (container?.contains(target)) return true;
		const branches2 = branchesRef.current;
		if (!branches2) return false;
		return branches2.some((branch) => branch.contains(target));
	}, [container]);
	const focusScope = import_react.useRef({
		paused: false,
		pause() {
			this.paused = true;
		},
		resume() {
			this.paused = false;
		}
	}).current;
	const parentTabBoundary = import_react.useContext(TabBoundaryContext);
	const parentMountState = import_react.useContext(ParentFocusScopeContext);
	const mountState = import_react.useRef({
		isMounted: false,
		pendingNestedMounts: /* @__PURE__ */ new Set()
	}).current;
	import_react.useEffect(() => {
		if (!trapped || !container) return;
		let isRestoringFocus = false;
		function restoreFocus() {
			if (isRestoringFocus) return;
			isRestoringFocus = true;
			try {
				focus(lastFocusedElementRef.current, { select: true });
			} finally {
				isRestoringFocus = false;
			}
		}
		__name$4(restoreFocus, "restoreFocus");
		const eventsHandledInRoot = /* @__PURE__ */ new WeakSet();
		function handleFocusIn(event) {
			eventsHandledInRoot.add(event);
			if (focusScope.paused || !container) return;
			const target = event.target;
			if (isTargetInScope(target)) lastFocusedElementRef.current = target;
			else restoreFocus();
		}
		__name$4(handleFocusIn, "handleFocusIn");
		function handleFocusOut(event) {
			if (focusScope.paused || !container) return;
			const relatedTarget = event.relatedTarget;
			if (relatedTarget === null) return;
			if (!isTargetInScope(relatedTarget)) restoreFocus();
		}
		__name$4(handleFocusOut, "handleFocusOut");
		function handleMutations(mutations) {
			if (!container) return;
			if (getRootActiveElement(container) !== getOwnerDocument(container).body) return;
			if (isTargetInScope(lastFocusedElementRef.current)) return;
			for (const mutation of mutations) if (mutation.removedNodes.length > 0) {
				focus(container);
				return;
			}
		}
		__name$4(handleMutations, "handleMutations");
		function handleDocumentFocusIn(event) {
			if (!eventsHandledInRoot.has(event)) handleFocusIn(event);
		}
		__name$4(handleDocumentFocusIn, "handleDocumentFocusIn");
		const rootNode = getRootNode(container);
		const ownerDocument = getOwnerDocument(container);
		rootNode.addEventListener("focusin", handleFocusIn);
		rootNode.addEventListener("focusout", handleFocusOut);
		if (rootNode !== ownerDocument) ownerDocument.addEventListener("focusin", handleDocumentFocusIn);
		const mutationObserver = new MutationObserver(handleMutations);
		mutationObserver.observe(container, {
			childList: true,
			subtree: true
		});
		return () => {
			rootNode.removeEventListener("focusin", handleFocusIn);
			rootNode.removeEventListener("focusout", handleFocusOut);
			ownerDocument.removeEventListener("focusin", handleDocumentFocusIn);
			mutationObserver.disconnect();
		};
	}, [
		trapped,
		container,
		focusScope.paused,
		isTargetInScope
	]);
	import_react.useEffect(() => {
		let unmount;
		function mount(parentMount) {
			const focusedElementBeforeMount = parentMount ? parentMount.focusedElementBeforeMount : getRootActiveElement(container ?? getOwnerDocument(container));
			if (container) unmount = mountFocusScope(container, focusedElementBeforeMount, Boolean(parentMount));
			mountState.isMounted = true;
			for (const mountNestedScope of mountState.pendingNestedMounts) mountNestedScope({ focusedElementBeforeMount });
			mountState.pendingNestedMounts.clear();
		}
		__name$4(mount, "mount");
		function mountFocusScope(container2, focusedElementBeforeMount, isMountingWithParent) {
			window.clearTimeout(unmountTimerRef.current);
			unmountTimerRef.current = void 0;
			focusScopesStack.add(focusScope);
			const focusedElement = getRootActiveElement(container2);
			const hasFocusedCandidate = container2.contains(focusedElementBeforeMount);
			const previouslyFocusedElement = container2.contains(focusedElement) ? focusedElementBeforeMount : focusedElement;
			if (!hasFocusedCandidate) {
				const mountEvent = new CustomEvent(AUTOFOCUS_ON_MOUNT, EVENT_OPTIONS);
				container2.addEventListener(AUTOFOCUS_ON_MOUNT, onMountAutoFocus);
				container2.dispatchEvent(mountEvent);
				if (!mountEvent.defaultPrevented) {
					focusFirst(removeLinks(getTabbableCandidates(container2)), { select: true });
					if (getRootActiveElement(container2) === focusedElement && !container2.contains(focusedElement)) focus(container2);
				}
			}
			const ownerDocument = getOwnerDocument(container2);
			const rootNode = getRootNode(container2);
			let stopWaitingForFocus;
			if (isMountingWithParent && !isTargetInScope(getRootActiveElement(container2))) {
				focusScopesStack.remove(focusScope);
				focusScope.pause();
				const activate = /* @__PURE__ */ __name$4(() => {
					stopWaitingForFocus?.();
					focusScope.resume();
					focusScopesStack.add(focusScope);
				}, "activate");
				const handleFocusOut = /* @__PURE__ */ __name$4((event) => {
					if (isTargetInScope(event.relatedTarget)) activate();
				}, "handleFocusOut");
				const handleFocusIn = /* @__PURE__ */ __name$4((event) => {
					if (isTargetInScope(event.target)) activate();
				}, "handleFocusIn");
				rootNode.addEventListener("focusout", handleFocusOut, { capture: true });
				rootNode.addEventListener("focusin", handleFocusIn, { capture: true });
				stopWaitingForFocus = /* @__PURE__ */ __name$4(() => {
					rootNode.removeEventListener("focusout", handleFocusOut, { capture: true });
					rootNode.removeEventListener("focusin", handleFocusIn, { capture: true });
					stopWaitingForFocus = void 0;
				}, "stopWaitingForFocus");
			}
			return () => {
				stopWaitingForFocus?.();
				container2.removeEventListener(AUTOFOCUS_ON_MOUNT, onMountAutoFocus);
				const UnmountEvent = CustomEvent;
				unmountTimerRef.current = window.setTimeout(() => {
					unmountTimerRef.current = void 0;
					const unmountEvent = new UnmountEvent(AUTOFOCUS_ON_UNMOUNT, EVENT_OPTIONS);
					container2.addEventListener(AUTOFOCUS_ON_UNMOUNT, onUnmountAutoFocus);
					container2.dispatchEvent(unmountEvent);
					if (!unmountEvent.defaultPrevented) focus(previouslyFocusedElement ?? ownerDocument.body, { select: true });
					container2.removeEventListener(AUTOFOCUS_ON_UNMOUNT, onUnmountAutoFocus);
					focusScopesStack.remove(focusScope);
				}, 0);
			};
		}
		__name$4(mountFocusScope, "mountFocusScope");
		if (parentMountState && !parentMountState.isMounted) parentMountState.pendingNestedMounts.add(mount);
		else mount();
		return () => {
			parentMountState?.pendingNestedMounts.delete(mount);
			mountState.isMounted = false;
			unmount?.();
		};
	}, [
		container,
		onMountAutoFocus,
		onUnmountAutoFocus,
		focusScope,
		mountState,
		parentMountState,
		isTargetInScope
	]);
	const handleKeyDown = import_react.useCallback((event) => {
		if (!loop && !trapped) return;
		if (focusScope.paused) return;
		if (event.nativeEvent.isComposing || event.keyCode === 229) return;
		const isTabKey = event.key === "Tab" && !event.altKey && !event.ctrlKey && !event.metaKey;
		const container2 = event.currentTarget;
		const focusedElement = getRootActiveElement(container2);
		if (isTabKey && focusedElement) {
			const [first, last] = getTabbableEdges(container2);
			if (!(first && last)) {
				if (focusedElement === container2) event.preventDefault();
			} else {
				const edge = event.shiftKey ? first : last;
				const oppositeEdge = event.shiftKey ? last : first;
				let isAtEdge = focusedElement === edge;
				if (!isAtEdge && container2.contains(focusedElement) && (isRadioInputElement(focusedElement) || isRadioInputElement(edge))) {
					const candidates = getTabbableCandidates(container2, { position: focusedElement });
					const nextCandidates = getNextTabbableCandidates(event.shiftKey ? candidates.reverse() : candidates, focusedElement).filter(isVisible);
					const [nextCandidate] = nextCandidates;
					if (!nextCandidate) isAtEdge = isRadioInputElement(focusedElement);
					else if (isRestOfRadioGroup(nextCandidates, candidates)) {
						event.preventDefault();
						focus(nextCandidate, { preventScroll: false });
					}
				}
				if (isAtEdge) {
					event.preventDefault();
					if (loop) focus(oppositeEdge, {
						select: true,
						preventScroll: false
					});
				}
			}
		}
	}, [
		loop,
		trapped,
		focusScope.paused
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ParentFocusScopeContext.Provider, {
		value: mountState,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabBoundaryContext.Provider, {
			value: loop || trapped ? container : parentTabBoundary,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primitive.div, {
				tabIndex: -1,
				...scopeProps,
				ref: composedRefs,
				onKeyDown: handleKeyDown
			})
		})
	});
}, "FocusScope"));
function useFocusScopeTabBoundary() {
	return import_react.useContext(TabBoundaryContext);
}
__name$4(useFocusScopeTabBoundary, "useFocusScopeTabBoundary");
var FocusScopeBranchContext = import_react.createContext(null);
function FocusScopeBranchProvider({ registry, children }) {
	if (!registry) return children;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FocusScopeBranchContext.Provider, {
		value: registry,
		children
	});
}
__name$4(FocusScopeBranchProvider, "FocusScopeBranchProvider");
function useFocusScopeBranchRegistry() {
	const [nodes, setNodes] = import_react.useState([]);
	return {
		nodes,
		registry: import_react.useMemo(() => ({
			add: /* @__PURE__ */ __name$4((node) => setNodes((prev) => prev.includes(node) ? prev : [...prev, node]), "add"),
			remove: /* @__PURE__ */ __name$4((node) => setNodes((prev) => prev.filter((current) => current !== node)), "remove")
		}), [])
	};
}
__name$4(useFocusScopeBranchRegistry, "useFocusScopeBranchRegistry");
function useFocusScopeBranch(node) {
	const registry = import_react.useContext(FocusScopeBranchContext);
	import_react.useEffect(() => {
		if (!node || !registry) return;
		registry.add(node);
		return () => registry.remove(node);
	}, [node, registry]);
}
__name$4(useFocusScopeBranch, "useFocusScopeBranch");
function focusFirst(candidates, { select = false } = {}) {
	const [firstCandidate] = candidates;
	if (!firstCandidate) return;
	const previouslyFocusedElement = getRootActiveElement(firstCandidate);
	for (const candidate of candidates) {
		focus(candidate, { select });
		if (getRootActiveElement(candidate) !== previouslyFocusedElement) return;
	}
}
__name$4(focusFirst, "focusFirst");
function isRestOfRadioGroup(nextCandidates, candidates) {
	const [nextCandidate] = nextCandidates;
	if (!nextCandidate) return false;
	const radioGroup = candidates.filter((candidate) => isInSameRadioGroup(candidate, nextCandidate));
	return radioGroup.length > nextCandidates.length && nextCandidates.every((candidate) => radioGroup.includes(candidate));
}
__name$4(isRestOfRadioGroup, "isRestOfRadioGroup");
function getRootNode(node) {
	const rootNode = node.getRootNode();
	if (rootNode.nodeType === rootNode.DOCUMENT_FRAGMENT_NODE && "host" in rootNode) return rootNode;
	return getOwnerDocument(node);
}
__name$4(getRootNode, "getRootNode");
function isSelectableInput(element) {
	return element.tagName === "INPUT" && typeof element.select === "function";
}
__name$4(isSelectableInput, "isSelectableInput");
function focus(element, { select = false, preventScroll = true } = {}) {
	if (element && element.focus) {
		const previouslyFocusedElement = getRootActiveElement(element);
		element.focus({ preventScroll });
		if (element !== previouslyFocusedElement && isSelectableInput(element) && select) element.select();
	}
}
__name$4(focus, "focus");
var focusScopesStack = createFocusScopesStack();
function createFocusScopesStack() {
	let stack = [];
	return {
		add(focusScope) {
			if (stack.includes(focusScope)) return;
			stack[0]?.pause();
			stack.unshift(focusScope);
			focusScope.resume();
		},
		remove(focusScope) {
			stack = arrayRemove(stack, focusScope);
			stack[0]?.resume();
		}
	};
}
__name$4(createFocusScopesStack, "createFocusScopesStack");
function removeLinks(items) {
	return items.filter((item) => item.tagName !== "A");
}
__name$4(removeLinks, "removeLinks");
// node_modules/@radix-ui/react-id/dist/index.mjs
var __defProp$3 = Object.defineProperty;
var __name$3 = (target, value) => __defProp$3(target, "name", {
	value,
	configurable: true
});
var useReactId = import_react[" useId ".trim().toString()];
var count = 0;
function useIdModern(deterministicId) {
	const id = useReactId();
	return deterministicId || `radix-${id}`;
}
__name$3(useIdModern, "useIdModern");
function useIdLegacy(deterministicId) {
	const [id, setId] = import_react.useState(void 0);
	useLayoutEffect2(() => {
		if (!deterministicId) setId((reactId) => reactId ?? String(count++));
	}, [deterministicId]);
	return deterministicId || (id ? `radix-${id}` : "");
}
__name$3(useIdLegacy, "useIdLegacy");
var useId = typeof useReactId === "function" ? useIdModern : useIdLegacy;
// node_modules/@radix-ui/react-portal/dist/index.mjs
var import_react_dom = /* @__PURE__ */ __toESM(require_react_dom(), 1);
var __defProp$2 = Object.defineProperty;
var __name$2 = (target, value) => __defProp$2(target, "name", {
	value,
	configurable: true
});
var PortalContext = import_react.createContext(null);
var Portal = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name$2(function Portal2(props, forwardedRef) {
	const { container: containerProp, ...portalProps } = props;
	const contextContainer = import_react.useContext(PortalContext);
	const registry = import_react.useContext(PortalRegistryContext);
	const unregisterRef = import_react.useRef(null);
	const registerElement = import_react.useCallback((element) => {
		unregisterRef.current?.();
		unregisterRef.current = element && registry ? registry.register(element) : null;
	}, [registry]);
	const composedRefs = useComposedRefs(forwardedRef, registerElement);
	if (!useIsHydrated()) return null;
	const container = containerProp || contextContainer || (canUseDOM ? getOwnerDocument(null).body : null);
	return container ? import_react_dom.createPortal(/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primitive.div, {
		...portalProps,
		ref: composedRefs
	}), container) : null;
}, "Portal"));
var PortalRegistryContext = import_react.createContext(null);
function PortalRegistryProvider({ registry, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PortalRegistryContext.Provider, {
		value: registry,
		children
	});
}
__name$2(PortalRegistryProvider, "PortalRegistryProvider");
function usePortalRegistry() {
	const parentRegistry = import_react.useContext(PortalRegistryContext);
	const [registry] = import_react.useState(() => {
		const elements = /* @__PURE__ */ new Set();
		const subscriptions = /* @__PURE__ */ new Set();
		return {
			elements,
			register(element) {
				elements.add(element);
				for (const subscription of subscriptions) notifySubscription(subscription, element);
				const unregisterFromParent = parentRegistry?.register(element);
				return () => {
					elements.delete(element);
					for (const { cleanups } of subscriptions) {
						cleanups.get(element)?.();
						cleanups.delete(element);
					}
					unregisterFromParent?.();
				};
			},
			subscribe(listener) {
				const subscription = {
					listener,
					cleanups: /* @__PURE__ */ new Map()
				};
				subscriptions.add(subscription);
				for (const element of elements) notifySubscription(subscription, element);
				return () => {
					subscriptions.delete(subscription);
				};
			}
		};
	});
	return registry;
}
__name$2(usePortalRegistry, "usePortalRegistry");
function notifySubscription(subscription, element) {
	const cleanup = subscription.listener(element);
	if (cleanup) subscription.cleanups.set(element, cleanup);
}
__name$2(notifySubscription, "notifySubscription");
var useSyncExternalStore = import_react[" useSyncExternalStore ".trim().toString()];
function subscribe() {
	return () => {};
}
__name$2(subscribe, "subscribe");
function useIsHydratedModern() {
	return useSyncExternalStore(subscribe, () => true, () => false);
}
__name$2(useIsHydratedModern, "useIsHydratedModern");
function useIsHydratedLegacy() {
	const [isHydrated, setIsHydrated] = import_react.useState(false);
	useLayoutEffect2(() => setIsHydrated(true), []);
	return isHydrated;
}
__name$2(useIsHydratedLegacy, "useIsHydratedLegacy");
var useIsHydrated = typeof useSyncExternalStore === "function" ? useIsHydratedModern : useIsHydratedLegacy;
// node_modules/@radix-ui/react-presence/dist/index.mjs
var __defProp$1 = Object.defineProperty;
var __name$1 = (target, value) => __defProp$1(target, "name", {
	value,
	configurable: true
});
function useStateMachine(initialState, machine) {
	const [state, setState] = import_react.useState(initialState);
	const stateRef = import_react.useRef(state);
	return [state, import_react.useCallback((event) => {
		const nextState = machine[stateRef.current][event];
		if (nextState !== void 0) {
			stateRef.current = nextState;
			setState(nextState);
		}
	}, [machine])];
}
__name$1(useStateMachine, "useStateMachine");
var Presence = /* @__PURE__ */ __name$1((props) => {
	const { present, children } = props;
	const presence = usePresence(present);
	const child = typeof children === "function" ? children({ present: presence.isPresent }) : import_react.Children.only(children);
	const ref = useStableComposedRefs(presence.ref, getElementRef(child));
	return typeof children === "function" || presence.isPresent ? import_react.cloneElement(child, { ref }) : null;
}, "Presence");
var PRESENCE_MACHINE = {
	mounted: {
		UNMOUNT: "unmounted",
		ANIMATION_OUT: "unmountSuspended"
	},
	unmountSuspended: {
		MOUNT: "mounted",
		ANIMATION_END: "unmounted"
	},
	unmounted: { MOUNT: "mounted" }
};
function usePresence(present) {
	const mountedRef = import_react.useRef(false);
	const animationCleanupRef = import_react.useRef(void 0);
	const stylesRef = import_react.useRef(null);
	const prevPresentRef = import_react.useRef(present);
	const prevAnimationNameRef = import_react.useRef("none");
	const mountAnimationNameRef = import_react.useRef(void 0);
	const [state, send] = useStateMachine(present ? "mounted" : "unmounted", PRESENCE_MACHINE);
	useLayoutEffect2(() => {
		mountedRef.current = true;
		if (!animationCleanupRef.current) send("ANIMATION_END");
		return () => {
			mountedRef.current = false;
		};
	}, [send]);
	import_react.useEffect(() => {
		if (state === "mounted") {
			prevAnimationNameRef.current = mountAnimationNameRef.current ?? getAnimationName(stylesRef.current);
			mountAnimationNameRef.current = void 0;
		} else prevAnimationNameRef.current = "none";
	}, [state]);
	useLayoutEffect2(() => {
		const styles = stylesRef.current;
		const wasPresent = prevPresentRef.current;
		if (wasPresent !== present) {
			const prevAnimationName = prevAnimationNameRef.current;
			const currentAnimationName = getAnimationName(styles);
			if (present) {
				mountAnimationNameRef.current = currentAnimationName;
				send("MOUNT");
			} else if (currentAnimationName === "none" || styles?.display === "none") send("UNMOUNT");
			else if (wasPresent && prevAnimationName !== currentAnimationName) send("ANIMATION_OUT");
			else send("UNMOUNT");
			prevPresentRef.current = present;
		}
	}, [present, send]);
	const subscribeToAnimation = import_react.useCallback((node) => {
		let timeoutId;
		let restoreFillMode;
		const ownerWindow = getOwnerWindow(node);
		const handleAnimationEnd = /* @__PURE__ */ __name$1((event) => {
			const isCurrentAnimation = getAnimationName(stylesRef.current).includes(CSS.escape(event.animationName));
			if (event.target === node && isCurrentAnimation) {
				send("ANIMATION_END");
				if (!prevPresentRef.current) {
					if (!restoreFillMode) {
						const originalFillMode = node.style.animationFillMode;
						restoreFillMode = /* @__PURE__ */ __name$1(() => {
							if (node.style.animationFillMode === "forwards") node.style.animationFillMode = originalFillMode;
						}, "restoreFillMode");
					}
					node.style.animationFillMode = "forwards";
					ownerWindow.clearTimeout(timeoutId);
					timeoutId = ownerWindow.setTimeout(() => {
						restoreFillMode?.();
						restoreFillMode = void 0;
					});
				}
			}
		}, "handleAnimationEnd");
		const handleAnimationStart = /* @__PURE__ */ __name$1((event) => {
			if (event.target === node) prevAnimationNameRef.current = getAnimationName(stylesRef.current);
		}, "handleAnimationStart");
		node.addEventListener("animationstart", handleAnimationStart);
		node.addEventListener("animationcancel", handleAnimationEnd);
		node.addEventListener("animationend", handleAnimationEnd);
		return () => {
			ownerWindow.clearTimeout(timeoutId);
			restoreFillMode?.();
			node.removeEventListener("animationstart", handleAnimationStart);
			node.removeEventListener("animationcancel", handleAnimationEnd);
			node.removeEventListener("animationend", handleAnimationEnd);
		};
	}, [send]);
	return {
		isPresent: ["mounted", "unmountSuspended"].includes(state),
		ref: import_react.useCallback((node) => {
			animationCleanupRef.current?.();
			animationCleanupRef.current = void 0;
			if (node) {
				const styles = getOwnerWindow(node).getComputedStyle(node);
				stylesRef.current = styles;
				mountAnimationNameRef.current = getAnimationName(styles);
				animationCleanupRef.current = subscribeToAnimation(node);
			} else {
				stylesRef.current = null;
				queueMicrotask(() => {
					if (mountedRef.current && !animationCleanupRef.current) send("ANIMATION_END");
				});
			}
		}, [send, subscribeToAnimation])
	};
}
__name$1(usePresence, "usePresence");
function setRef(ref, value) {
	if (typeof ref === "function") return ref(value);
	else if (ref !== null && ref !== void 0) ref.current = value;
}
__name$1(setRef, "setRef");
function useStableComposedRefs(...refs) {
	const refsRef = import_react.useRef(refs);
	refsRef.current = refs;
	const attachedRefsRef = import_react.useRef([]);
	return import_react.useCallback((node) => {
		if (node === null) {
			const attachedRefs = attachedRefsRef.current;
			attachedRefsRef.current = [];
			for (const ref of attachedRefs) setRef(ref, null);
			return;
		}
		const currentRefs = refsRef.current;
		attachedRefsRef.current = currentRefs;
		let hasCleanup = false;
		const cleanups = currentRefs.map((ref) => {
			const cleanup = setRef(ref, node);
			if (!hasCleanup && typeof cleanup === "function") hasCleanup = true;
			return cleanup;
		});
		if (hasCleanup) return () => {
			attachedRefsRef.current = [];
			for (let i = 0; i < cleanups.length; i++) {
				const cleanup = cleanups[i];
				if (typeof cleanup === "function") cleanup();
				else setRef(currentRefs[i], null);
			}
		};
	}, []);
}
__name$1(useStableComposedRefs, "useStableComposedRefs");
function getAnimationName(styles) {
	return styles?.animationName || "none";
}
__name$1(getAnimationName, "getAnimationName");
function getElementRef(element) {
	let getter = Object.getOwnPropertyDescriptor(element.props, "ref")?.get;
	let mayWarn = getter && "isReactWarning" in getter && getter.isReactWarning;
	if (mayWarn) return element.ref;
	getter = Object.getOwnPropertyDescriptor(element, "ref")?.get;
	mayWarn = getter && "isReactWarning" in getter && getter.isReactWarning;
	if (mayWarn) return element.props.ref;
	return element.props.ref || element.ref;
}
__name$1(getElementRef, "getElementRef");
// node_modules/@radix-ui/utils/dist/aria-hidden.mjs
var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", {
	value,
	configurable: true
});
var counterMap = /* @__PURE__ */ new WeakMap();
var uncontrolledNodes = /* @__PURE__ */ new WeakMap();
var lockCount = 0;
var markerMap = /* @__PURE__ */ new Map();
var SKIPPED_ELEMENTS = /* @__PURE__ */ new Set([
	"link",
	"meta",
	"noscript",
	"script",
	"style",
	"template"
]);
var EXCLUDED_SELECTOR = "[aria-live], [data-radix-aria-hidden-exclude]";
var EXCLUDED_ELEMENT_MOUNT_EVENT = "radix-aria-hidden-exclude-mount";
var EXCLUDED_ELEMENT_UNMOUNT_EVENT = "radix-aria-hidden-exclude-unmount";
function notifyExcludedElementMounted(element) {
	dispatchEvent(element, new Event(EXCLUDED_ELEMENT_MOUNT_EVENT, {
		bubbles: true,
		composed: true
	}));
}
__name(notifyExcludedElementMounted, "notifyExcludedElementMounted");
function notifyExcludedElementUnmounting(element) {
	dispatchEvent(element, new Event(EXCLUDED_ELEMENT_UNMOUNT_EVENT, {
		bubbles: true,
		composed: true
	}));
}
__name(notifyExcludedElementUnmounting, "notifyExcludedElementUnmounting");
var nativeDom;
function getNativeDomMembers() {
	const getNativeGetter = /* @__PURE__ */ __name((prototype, name) => Object.getOwnPropertyDescriptor(prototype, name).get, "getNativeGetter");
	return {
		nodeType: getNativeGetter(Node.prototype, "nodeType"),
		parentNode: getNativeGetter(Node.prototype, "parentNode"),
		parentElement: getNativeGetter(Node.prototype, "parentElement"),
		isConnected: getNativeGetter(Node.prototype, "isConnected"),
		contains: Node.prototype.contains,
		localName: getNativeGetter(Element.prototype, "localName"),
		firstElementChild: getNativeGetter(Element.prototype, "firstElementChild"),
		nextElementSibling: getNativeGetter(Element.prototype, "nextElementSibling"),
		getAttribute: Element.prototype.getAttribute,
		setAttribute: Element.prototype.setAttribute,
		removeAttribute: Element.prototype.removeAttribute,
		querySelectorAll: Element.prototype.querySelectorAll,
		getElementsByTagName: Element.prototype.getElementsByTagName,
		addEventListener: EventTarget.prototype.addEventListener,
		removeEventListener: EventTarget.prototype.removeEventListener,
		dispatchEvent: EventTarget.prototype.dispatchEvent
	};
}
__name(getNativeDomMembers, "getNativeDomMembers");
function getNativeDom() {
	nativeDom ??= getNativeDomMembers();
	return nativeDom;
}
__name(getNativeDom, "getNativeDom");
function isElement(node) {
	return getNativeDom().nodeType.call(node) === Node.ELEMENT_NODE;
}
__name(isElement, "isElement");
function getParentNode(node) {
	return getNativeDom().parentNode.call(node);
}
__name(getParentNode, "getParentNode");
function getParentElement(node) {
	return getNativeDom().parentElement.call(node);
}
__name(getParentElement, "getParentElement");
function isConnected(node) {
	return getNativeDom().isConnected.call(node);
}
__name(isConnected, "isConnected");
function contains(node, other) {
	return getNativeDom().contains.call(node, other);
}
__name(contains, "contains");
function getLocalName(element) {
	return getNativeDom().localName.call(element);
}
__name(getLocalName, "getLocalName");
function getFirstElementChild(parent) {
	return isElement(parent) ? getNativeDom().firstElementChild.call(parent) : parent.firstElementChild;
}
__name(getFirstElementChild, "getFirstElementChild");
function getNextElementSibling(element) {
	return getNativeDom().nextElementSibling.call(element);
}
__name(getNextElementSibling, "getNextElementSibling");
function getAttribute(element, name) {
	return getNativeDom().getAttribute.call(element, name);
}
__name(getAttribute, "getAttribute");
function setAttribute(element, name, value) {
	getNativeDom().setAttribute.call(element, name, value);
}
__name(setAttribute, "setAttribute");
function removeAttribute(element, name) {
	getNativeDom().removeAttribute.call(element, name);
}
__name(removeAttribute, "removeAttribute");
function querySelectorAll(parent, selectors) {
	return isElement(parent) ? getNativeDom().querySelectorAll.call(parent, selectors) : parent.querySelectorAll(selectors);
}
__name(querySelectorAll, "querySelectorAll");
function getRenderingSlots(root) {
	const renderingSlots = [];
	const addIfRendering = /* @__PURE__ */ __name((slot) => {
		if ("assignedNodes" in slot && typeof slot.assignedNodes === "function" && slot.assignedNodes().length > 0) renderingSlots.push(slot);
	}, "addIfRendering");
	if (isElement(root) && getLocalName(root) === "slot") addIfRendering(root);
	for (let child = getFirstElementChild(root); child !== null; child = getNextElementSibling(child)) {
		if (getLocalName(child) === "slot") addIfRendering(child);
		for (const slot of getNativeDom().getElementsByTagName.call(child, "slot")) addIfRendering(slot);
	}
	return renderingSlots;
}
__name(getRenderingSlots, "getRenderingSlots");
function addEventListener(target, type, listener) {
	getNativeDom().addEventListener.call(target, type, listener);
}
__name(addEventListener, "addEventListener");
function removeEventListener(target, type, listener) {
	getNativeDom().removeEventListener.call(target, type, listener);
}
__name(removeEventListener, "removeEventListener");
function dispatchEvent(target, event) {
	getNativeDom().dispatchEvent.call(target, event);
}
__name(dispatchEvent, "dispatchEvent");
function getContainingShadowRoot(node) {
	const parent = getParentNode(node);
	if (!parent) return null;
	if (getNativeDom().nodeType.call(parent) === Node.DOCUMENT_FRAGMENT_NODE) return parent.host ? parent : null;
	return getContainingShadowRoot(parent);
}
__name(getContainingShadowRoot, "getContainingShadowRoot");
function unwrapHost(node) {
	return getContainingShadowRoot(node)?.host ?? null;
}
__name(unwrapHost, "unwrapHost");
function getEventTarget(event) {
	return event.composedPath()[0] ?? event.target;
}
__name(getEventTarget, "getEventTarget");
function getComposedParentElement(node) {
	const parent = getParentNode(node);
	if (parent && getNativeDom().nodeType.call(parent) === Node.DOCUMENT_FRAGMENT_NODE) return parent.host ?? null;
	return getParentElement(node);
}
__name(getComposedParentElement, "getComposedParentElement");
function getCorrectedTarget(parent, target) {
	let current = target;
	while (current) {
		if (contains(parent, current)) return current;
		current = unwrapHost(current);
	}
	return null;
}
__name(getCorrectedTarget, "getCorrectedTarget");
function getShadowRootsBetween(parent, target) {
	const roots = [];
	let current = target;
	while (current && !contains(parent, current)) {
		const shadowRoot = getContainingShadowRoot(current);
		if (!shadowRoot) break;
		roots.push(shadowRoot);
		current = shadowRoot.host;
	}
	return roots;
}
__name(getShadowRootsBetween, "getShadowRootsBetween");
function correctTargets(parent, targets) {
	const correctedTargets = /* @__PURE__ */ new Map();
	for (const target of targets) {
		const correctedTarget = getCorrectedTarget(parent, target);
		if (correctedTarget) correctedTargets.set(target, correctedTarget);
	}
	return correctedTargets;
}
__name(correctTargets, "correctTargets");
function applyAttributeToOthers(originalTargets, parentNode, markerName, controlAttribute) {
	const targets = correctTargets(parentNode, originalTargets);
	const markerCounter = markerMap.get(markerName) ?? /* @__PURE__ */ new WeakMap();
	markerMap.set(markerName, markerCounter);
	const hiddenNodes = /* @__PURE__ */ new Set();
	const visibleAncestors = /* @__PURE__ */ new WeakSet();
	const keptTargets = new Map(targets);
	for (const target of querySelectorAll(parentNode, EXCLUDED_SELECTOR)) keptTargets.set(target, target);
	const shadowRoots = /* @__PURE__ */ new Set();
	for (const [target, correctedTarget] of targets) {
		if (correctedTarget === target) continue;
		visibleAncestors.add(correctedTarget);
		if (!isInsideKeptElement(correctedTarget)) for (const shadowRoot of getShadowRootsBetween(parentNode, target).reverse()) {
			if (isInsideKeptElement(shadowRoot.host)) break;
			shadowRoots.add(shadowRoot);
			keepExcludedElementsInShadowRoot(shadowRoot, correctedTarget);
		}
	}
	let elementsToKeep = /* @__PURE__ */ new Set();
	let elementsToStop = /* @__PURE__ */ new Set();
	let isReleased = false;
	hideOutsideKeptTargets(parentNode, keptTargets.values());
	for (const shadowRoot of shadowRoots) hideInsideShadowRoot(shadowRoot);
	lockCount++;
	addEventListener(parentNode, EXCLUDED_ELEMENT_MOUNT_EVENT, handleExcludedElementMount);
	addEventListener(parentNode, EXCLUDED_ELEMENT_UNMOUNT_EVENT, handleExcludedElementUnmount);
	return Object.assign(/* @__PURE__ */ __name(() => {
		isReleased = true;
		removeEventListener(parentNode, EXCLUDED_ELEMENT_MOUNT_EVENT, handleExcludedElementMount);
		removeEventListener(parentNode, EXCLUDED_ELEMENT_UNMOUNT_EVENT, handleExcludedElementUnmount);
		for (const node of hiddenNodes) unhideNode(node);
		lockCount--;
		if (!lockCount) {
			counterMap = /* @__PURE__ */ new WeakMap();
			uncontrolledNodes = /* @__PURE__ */ new WeakMap();
			markerMap.clear();
		}
	}, "undo"), { keep(element) {
		if (!isReleased) keepAddedElement(element);
		return () => releaseRemovedElement(element);
	} });
	function hideOutsideKeptTargets(root, targetsToKeep) {
		elementsToKeep = /* @__PURE__ */ new Set();
		elementsToStop = new Set(keptTargets.keys());
		for (const target of targetsToKeep) keep(target);
		deep(root);
		elementsToKeep.clear();
		elementsToStop.clear();
	}
	function keepExcludedElementsInShadowRoot(shadowRoot, standIn) {
		visibleAncestors.add(shadowRoot.host);
		for (const element of querySelectorAll(shadowRoot, EXCLUDED_SELECTOR)) if (!keptTargets.has(element)) keptTargets.set(element, standIn);
	}
	function hideInsideShadowRoot(shadowRoot) {
		const targetsInShadowRoot = getRenderingSlots(shadowRoot);
		for (const target of keptTargets.keys()) {
			const corrected = getCorrectedTarget(shadowRoot, target);
			if (corrected) targetsInShadowRoot.push(corrected);
		}
		hideOutsideKeptTargets(shadowRoot, targetsInShadowRoot);
	}
	function containsRenderingSlot(shadowRoot, node) {
		return shadowRoot !== null && contains(shadowRoot, node) && getRenderingSlots(node).length > 0;
	}
	function isInsideKeptElement(node) {
		for (const target of keptTargets.keys()) if (contains(target, node)) return true;
		return false;
	}
	function hideNode(node) {
		const attr = getAttribute(node, controlAttribute);
		const alreadyHidden = controlAttribute === "inert" ? attr !== null : attr !== null && attr !== "false";
		const counterValue = (counterMap.get(node) || 0) + 1;
		const markerValue = (markerCounter.get(node) || 0) + 1;
		counterMap.set(node, counterValue);
		markerCounter.set(node, markerValue);
		hiddenNodes.add(node);
		if (counterValue === 1 && alreadyHidden) uncontrolledNodes.set(node, true);
		if (markerValue === 1) setAttribute(node, markerName, "true");
		if (!alreadyHidden) setAttribute(node, controlAttribute, "true");
	}
	function unhideNode(node) {
		const counterValue = counterMap.get(node) - 1;
		const markerValue = markerCounter.get(node) - 1;
		counterMap.set(node, counterValue);
		markerCounter.set(node, markerValue);
		hiddenNodes.delete(node);
		if (!counterValue) {
			if (!uncontrolledNodes.has(node)) removeAttribute(node, controlAttribute);
			uncontrolledNodes.delete(node);
		}
		if (!markerValue) removeAttribute(node, markerName);
	}
	function containsKeptTarget(node) {
		for (const [target, correctedTarget] of keptTargets) if (contains(node, target) || correctedTarget !== target && (contains(node, correctedTarget) || getCorrectedTarget(node, target) !== null)) return true;
		return false;
	}
	function handleExcludedElementMount(event) {
		keepAddedElement(getEventTarget(event));
	}
	function handleExcludedElementUnmount(event) {
		releaseRemovedElement(getEventTarget(event));
	}
	function keepAddedElement(element) {
		if (keptTargets.has(element)) return;
		const correctedTarget = getCorrectedTarget(parentNode, element);
		if (!correctedTarget) return;
		let hiddenAncestor = null;
		let isInsideVisibleAncestor = false;
		let node = element;
		while (node) {
			if (hiddenNodes.has(node)) {
				hiddenAncestor = node;
				break;
			}
			if (visibleAncestors.has(node)) isInsideVisibleAncestor = true;
			node = getParentElementInside(node);
		}
		if (!hiddenAncestor && !isInsideVisibleAncestor) return;
		keptTargets.set(element, correctedTarget);
		if (correctedTarget !== element) visibleAncestors.add(correctedTarget);
		if (!hiddenAncestor) return;
		unhideNode(hiddenAncestor);
		if (contains(hiddenAncestor, element)) {
			const isInsideShadowRoot = getContainingShadowRoot(hiddenAncestor) !== null;
			hideOutsideKeptTargets(hiddenAncestor, [element, ...isInsideShadowRoot ? getRenderingSlots(hiddenAncestor) : []]);
			return;
		}
		const ancestorTarget = getCorrectedTarget(hiddenAncestor, element);
		const elementShadowRoots = getShadowRootsBetween(hiddenAncestor, element);
		for (const shadowRoot of elementShadowRoots) keepExcludedElementsInShadowRoot(shadowRoot, correctedTarget);
		if (ancestorTarget) {
			const isInsideShadowRoot = getContainingShadowRoot(hiddenAncestor) !== null;
			hideOutsideKeptTargets(hiddenAncestor, [ancestorTarget, ...isInsideShadowRoot ? getRenderingSlots(hiddenAncestor) : []]);
		}
		for (const shadowRoot of elementShadowRoots) hideInsideShadowRoot(shadowRoot);
	}
	function releaseRemovedElement(element) {
		const correctedTarget = keptTargets.get(element);
		if (!correctedTarget) return;
		const ancestors = [];
		let ancestor = getParentElementInside(element);
		while (ancestor) {
			ancestors.push(ancestor);
			ancestor = getParentElementInside(ancestor);
		}
		const elementShadowRoots = correctedTarget === element ? [] : getShadowRootsBetween(parentNode, element);
		queueMicrotask(() => {
			if (isReleased || isConnected(element)) return;
			keptTargets.delete(element);
			for (const [target, correctedTarget2] of keptTargets) if (correctedTarget2 !== target && !isConnected(target)) keptTargets.delete(target);
			let nodeToHide = null;
			for (const ancestor2 of ancestors) {
				if (!isConnected(ancestor2)) continue;
				if (containsKeptTarget(ancestor2) || isInsideKeptElement(ancestor2)) break;
				const ancestorShadowRoot = getContainingShadowRoot(ancestor2);
				if (visibleAncestors.has(ancestor2) && !containsRenderingSlot(ancestorShadowRoot, ancestor2)) nodeToHide = ancestor2;
			}
			if (!nodeToHide) return;
			const hiddenShadowRoots = elementShadowRoots.filter((sr) => getCorrectedTarget(nodeToHide, sr.host) !== null);
			for (const node of hiddenNodes) if (contains(nodeToHide, node) || hiddenShadowRoots.some((sr) => contains(sr, node))) unhideNode(node);
			hideNode(nodeToHide);
		});
	}
	function getParentElementInside(node) {
		return getParentNode(node) === parentNode ? null : getComposedParentElement(node);
	}
	function keep(el) {
		if (!el || elementsToKeep.has(el)) return;
		elementsToKeep.add(el);
		keep(getParentNode(el));
	}
	function deep(parent) {
		if (!parent || elementsToStop.has(parent)) return;
		visibleAncestors.add(parent);
		for (let node = getFirstElementChild(parent); node !== null; node = getNextElementSibling(node)) {
			if (SKIPPED_ELEMENTS.has(getLocalName(node))) continue;
			if (elementsToKeep.has(node)) deep(node);
			else try {
				hideNode(node);
			} catch (e) {}
		}
	}
}
__name(applyAttributeToOthers, "applyAttributeToOthers");
function hideOthers(originalTargets, parentNode, markerName = "data-aria-hidden") {
	return applyAttributeToOthers(originalTargets, parentNode, markerName, "aria-hidden");
}
__name(hideOthers, "hideOthers");
function inertOthers(originalTargets, parentNode, markerName = "data-inert-ed") {
	return applyAttributeToOthers(originalTargets, parentNode, markerName, "inert");
}
__name(inertOthers, "inertOthers");
function supportsInert() {
	return typeof HTMLElement !== "undefined" && HTMLElement.prototype.hasOwnProperty("inert");
}
__name(supportsInert, "supportsInert");
function suppressOthers(originalTargets, parentNode, markerName = "data-suppressed") {
	return (supportsInert() ? inertOthers : hideOthers)(originalTargets, parentNode, markerName);
}
__name(suppressOthers, "suppressOthers");
// node_modules/react-remove-scroll-bar/dist/es2015/constants.js
var zeroRightClassName = "right-scroll-bar-position";
var fullWidthClassName = "width-before-scroll-bar";
var noScrollbarsClassName = "with-scroll-bars-hidden";
/**
* Name of a CSS variable containing the amount of "hidden" scrollbar
* ! might be undefined ! use will fallback!
*/
var removedBarSizeVariable = "--removed-body-scroll-bar-size";
// node_modules/use-callback-ref/dist/es2015/assignRef.js
/**
* Assigns a value for a given ref, no matter of the ref format
* @param {RefObject} ref - a callback function or ref object
* @param value - a new value
*
* @see https://github.com/theKashey/use-callback-ref#assignref
* @example
* const refObject = useRef();
* const refFn = (ref) => {....}
*
* assignRef(refObject, "refValue");
* assignRef(refFn, "refValue");
*/
function assignRef(ref, value) {
	if (typeof ref === "function") ref(value);
	else if (ref) ref.current = value;
	return ref;
}
// node_modules/use-callback-ref/dist/es2015/useRef.js
/**
* creates a MutableRef with ref change callback
* @param initialValue - initial ref value
* @param {Function} callback - a callback to run when value changes
*
* @example
* const ref = useCallbackRef(0, (newValue, oldValue) => console.log(oldValue, '->', newValue);
* ref.current = 1;
* // prints 0 -> 1
*
* @see https://reactjs.org/docs/hooks-reference.html#useref
* @see https://github.com/theKashey/use-callback-ref#usecallbackref---to-replace-reactuseref
* @returns {MutableRefObject}
*/
function useCallbackRef(initialValue, callback) {
	var ref = (0, import_react.useState)(function() {
		return {
			value: initialValue,
			callback,
			facade: {
				get current() {
					return ref.value;
				},
				set current(value) {
					var last = ref.value;
					if (last !== value) {
						ref.value = value;
						ref.callback(value, last);
					}
				}
			}
		};
	})[0];
	ref.callback = callback;
	return ref.facade;
}
// node_modules/use-callback-ref/dist/es2015/useMergeRef.js
var useIsomorphicLayoutEffect = typeof window !== "undefined" ? import_react.useLayoutEffect : import_react.useEffect;
var currentValues = /* @__PURE__ */ new WeakMap();
/**
* Merges two or more refs together providing a single interface to set their value
* @param {RefObject|Ref} refs
* @returns {MutableRefObject} - a new ref, which translates all changes to {refs}
*
* @see {@link mergeRefs} a version without buit-in memoization
* @see https://github.com/theKashey/use-callback-ref#usemergerefs
* @example
* const Component = React.forwardRef((props, ref) => {
*   const ownRef = useRef();
*   const domRef = useMergeRefs([ref, ownRef]); // 👈 merge together
*   return <div ref={domRef}>...</div>
* }
*/
function useMergeRefs(refs, defaultValue) {
	var callbackRef = useCallbackRef(defaultValue || null, function(newValue) {
		return refs.forEach(function(ref) {
			return assignRef(ref, newValue);
		});
	});
	useIsomorphicLayoutEffect(function() {
		var oldValue = currentValues.get(callbackRef);
		if (oldValue) {
			var prevRefs_1 = new Set(oldValue);
			var nextRefs_1 = new Set(refs);
			var current_1 = callbackRef.current;
			prevRefs_1.forEach(function(ref) {
				if (!nextRefs_1.has(ref)) assignRef(ref, null);
			});
			nextRefs_1.forEach(function(ref) {
				if (!prevRefs_1.has(ref)) assignRef(ref, current_1);
			});
		}
		currentValues.set(callbackRef, refs);
	}, [refs]);
	return callbackRef;
}
// node_modules/use-sidecar/dist/es2015/medium.js
function ItoI(a) {
	return a;
}
function innerCreateMedium(defaults, middleware) {
	if (middleware === void 0) middleware = ItoI;
	var buffer = [];
	var assigned = false;
	return {
		read: function() {
			if (assigned) throw new Error("Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.");
			if (buffer.length) return buffer[buffer.length - 1];
			return defaults;
		},
		useMedium: function(data) {
			var item = middleware(data, assigned);
			buffer.push(item);
			return function() {
				buffer = buffer.filter(function(x) {
					return x !== item;
				});
			};
		},
		assignSyncMedium: function(cb) {
			assigned = true;
			while (buffer.length) {
				var cbs = buffer;
				buffer = [];
				cbs.forEach(cb);
			}
			buffer = {
				push: function(x) {
					return cb(x);
				},
				filter: function() {
					return buffer;
				}
			};
		},
		assignMedium: function(cb) {
			assigned = true;
			var pendingQueue = [];
			if (buffer.length) {
				var cbs = buffer;
				buffer = [];
				cbs.forEach(cb);
				pendingQueue = buffer;
			}
			var executeQueue = function() {
				var cbs = pendingQueue;
				pendingQueue = [];
				cbs.forEach(cb);
			};
			var cycle = function() {
				return Promise.resolve().then(executeQueue);
			};
			cycle();
			buffer = {
				push: function(x) {
					pendingQueue.push(x);
					cycle();
				},
				filter: function(filter) {
					pendingQueue = pendingQueue.filter(filter);
					return buffer;
				}
			};
		}
	};
}
function createSidecarMedium(options) {
	if (options === void 0) options = {};
	var medium = innerCreateMedium(null);
	medium.options = __assign({
		async: true,
		ssr: false
	}, options);
	return medium;
}
// node_modules/use-sidecar/dist/es2015/exports.js
var SideCar = function(_a) {
	var sideCar = _a.sideCar, rest = __rest(_a, ["sideCar"]);
	if (!sideCar) throw new Error("Sidecar: please provide `sideCar` property to import the right car");
	var Target = sideCar.read();
	if (!Target) throw new Error("Sidecar medium not found");
	return import_react.createElement(Target, __assign({}, rest));
};
SideCar.isSideCarExport = true;
function exportSidecar(medium, exported) {
	medium.useMedium(exported);
	return SideCar;
}
// node_modules/react-remove-scroll/dist/es2015/medium.js
var effectCar = createSidecarMedium();
// node_modules/react-remove-scroll/dist/es2015/UI.js
var nothing = function() {};
/**
* Removes scrollbar from the page and contain the scroll within the Lock
*/
var RemoveScroll = import_react.forwardRef(function(props, parentRef) {
	var ref = import_react.useRef(null);
	var _a = import_react.useState({
		onScrollCapture: nothing,
		onWheelCapture: nothing,
		onTouchMoveCapture: nothing
	}), callbacks = _a[0], setCallbacks = _a[1];
	var forwardProps = props.forwardProps, children = props.children, className = props.className, removeScrollBar = props.removeScrollBar, enabled = props.enabled, shards = props.shards, sideCar = props.sideCar, noRelative = props.noRelative, noIsolation = props.noIsolation, inert = props.inert, allowPinchZoom = props.allowPinchZoom, _b = props.as, Container = _b === void 0 ? "div" : _b, gapMode = props.gapMode, rest = __rest(props, [
		"forwardProps",
		"children",
		"className",
		"removeScrollBar",
		"enabled",
		"shards",
		"sideCar",
		"noRelative",
		"noIsolation",
		"inert",
		"allowPinchZoom",
		"as",
		"gapMode"
	]);
	var SideCar = sideCar;
	var containerRef = useMergeRefs([ref, parentRef]);
	var containerProps = __assign(__assign({}, rest), callbacks);
	return import_react.createElement(import_react.Fragment, null, enabled && import_react.createElement(SideCar, {
		sideCar: effectCar,
		removeScrollBar,
		shards,
		noRelative,
		noIsolation,
		inert,
		setCallbacks,
		allowPinchZoom: !!allowPinchZoom,
		lockRef: ref,
		gapMode
	}), forwardProps ? import_react.cloneElement(import_react.Children.only(children), __assign(__assign({}, containerProps), { ref: containerRef })) : import_react.createElement(Container, __assign({}, containerProps, {
		className,
		ref: containerRef
	}), children));
});
RemoveScroll.defaultProps = {
	enabled: true,
	removeScrollBar: true,
	inert: false
};
RemoveScroll.classNames = {
	fullWidth: fullWidthClassName,
	zeroRight: zeroRightClassName
};
var getNonce = function() {
	if (typeof __webpack_nonce__ !== "undefined") return __webpack_nonce__;
};
// node_modules/react-style-singleton/dist/es2015/singleton.js
function makeStyleTag() {
	if (!document) return null;
	var tag = document.createElement("style");
	tag.type = "text/css";
	var nonce = getNonce();
	if (nonce) tag.setAttribute("nonce", nonce);
	return tag;
}
function injectStyles(tag, css) {
	if (tag.styleSheet) tag.styleSheet.cssText = css;
	else tag.appendChild(document.createTextNode(css));
}
function insertStyleTag(tag) {
	(document.head || document.getElementsByTagName("head")[0]).appendChild(tag);
}
var stylesheetSingleton = function() {
	var counter = 0;
	var stylesheet = null;
	return {
		add: function(style) {
			if (counter == 0) {
				if (stylesheet = makeStyleTag()) {
					injectStyles(stylesheet, style);
					insertStyleTag(stylesheet);
				}
			}
			counter++;
		},
		remove: function() {
			counter--;
			if (!counter && stylesheet) {
				stylesheet.parentNode && stylesheet.parentNode.removeChild(stylesheet);
				stylesheet = null;
			}
		}
	};
};
// node_modules/react-style-singleton/dist/es2015/hook.js
/**
* creates a hook to control style singleton
* @see {@link styleSingleton} for a safer component version
* @example
* ```tsx
* const useStyle = styleHookSingleton();
* ///
* useStyle('body { overflow: hidden}');
*/
var styleHookSingleton = function() {
	var sheet = stylesheetSingleton();
	return function(styles, isDynamic) {
		import_react.useEffect(function() {
			sheet.add(styles);
			return function() {
				sheet.remove();
			};
		}, [styles && isDynamic]);
	};
};
// node_modules/react-style-singleton/dist/es2015/component.js
/**
* create a Component to add styles on demand
* - styles are added when first instance is mounted
* - styles are removed when the last instance is unmounted
* - changing styles in runtime does nothing unless dynamic is set. But with multiple components that can lead to the undefined behavior
*/
var styleSingleton = function() {
	var useStyle = styleHookSingleton();
	var Sheet = function(_a) {
		var styles = _a.styles, dynamic = _a.dynamic;
		useStyle(styles, dynamic);
		return null;
	};
	return Sheet;
};
// node_modules/react-remove-scroll-bar/dist/es2015/utils.js
var zeroGap = {
	left: 0,
	top: 0,
	right: 0,
	gap: 0
};
var parse = function(x) {
	return parseInt(x || "", 10) || 0;
};
var getOffset = function(gapMode) {
	var cs = window.getComputedStyle(document.body);
	var left = cs[gapMode === "padding" ? "paddingLeft" : "marginLeft"];
	var top = cs[gapMode === "padding" ? "paddingTop" : "marginTop"];
	var right = cs[gapMode === "padding" ? "paddingRight" : "marginRight"];
	return [
		parse(left),
		parse(top),
		parse(right)
	];
};
var getGapWidth = function(gapMode) {
	if (gapMode === void 0) gapMode = "margin";
	if (typeof window === "undefined") return zeroGap;
	var offsets = getOffset(gapMode);
	var documentWidth = document.documentElement.clientWidth;
	var windowWidth = window.innerWidth;
	return {
		left: offsets[0],
		top: offsets[1],
		right: offsets[2],
		gap: Math.max(0, windowWidth - documentWidth + offsets[2] - offsets[0])
	};
};
// node_modules/react-remove-scroll-bar/dist/es2015/component.js
var Style = styleSingleton();
var lockAttribute = "data-scroll-locked";
var getStyles = function(_a, allowRelative, gapMode, important) {
	var left = _a.left, top = _a.top, right = _a.right, gap = _a.gap;
	if (gapMode === void 0) gapMode = "margin";
	return "\n  .".concat(noScrollbarsClassName, " {\n   overflow: hidden ").concat(important, ";\n   padding-right: ").concat(gap, "px ").concat(important, ";\n  }\n  body[").concat(lockAttribute, "] {\n    overflow: hidden ").concat(important, ";\n    overscroll-behavior: contain;\n    ").concat([
		allowRelative && "position: relative ".concat(important, ";"),
		gapMode === "margin" && "\n    padding-left: ".concat(left, "px;\n    padding-top: ").concat(top, "px;\n    padding-right: ").concat(right, "px;\n    margin-left:0;\n    margin-top:0;\n    margin-right: ").concat(gap, "px ").concat(important, ";\n    "),
		gapMode === "padding" && "padding-right: ".concat(gap, "px ").concat(important, ";")
	].filter(Boolean).join(""), "\n  }\n  \n  .").concat(zeroRightClassName, " {\n    right: ").concat(gap, "px ").concat(important, ";\n  }\n  \n  .").concat(fullWidthClassName, " {\n    margin-right: ").concat(gap, "px ").concat(important, ";\n  }\n  \n  .").concat(zeroRightClassName, " .").concat(zeroRightClassName, " {\n    right: 0 ").concat(important, ";\n  }\n  \n  .").concat(fullWidthClassName, " .").concat(fullWidthClassName, " {\n    margin-right: 0 ").concat(important, ";\n  }\n  \n  body[").concat(lockAttribute, "] {\n    ").concat(removedBarSizeVariable, ": ").concat(gap, "px;\n  }\n");
};
var getCurrentUseCounter = function() {
	var counter = parseInt(document.body.getAttribute("data-scroll-locked") || "0", 10);
	return isFinite(counter) ? counter : 0;
};
var useLockAttribute = function() {
	import_react.useEffect(function() {
		document.body.setAttribute(lockAttribute, (getCurrentUseCounter() + 1).toString());
		return function() {
			var newCounter = getCurrentUseCounter() - 1;
			if (newCounter <= 0) document.body.removeAttribute(lockAttribute);
			else document.body.setAttribute(lockAttribute, newCounter.toString());
		};
	}, []);
};
/**
* Removes page scrollbar and blocks page scroll when mounted
*/
var RemoveScrollBar = function(_a) {
	var noRelative = _a.noRelative, noImportant = _a.noImportant, _b = _a.gapMode, gapMode = _b === void 0 ? "margin" : _b;
	useLockAttribute();
	var gap = import_react.useMemo(function() {
		return getGapWidth(gapMode);
	}, [gapMode]);
	return import_react.createElement(Style, { styles: getStyles(gap, !noRelative, gapMode, !noImportant ? "!important" : "") });
};
// node_modules/react-remove-scroll/dist/es2015/aggresiveCapture.js
var passiveSupported = false;
if (typeof window !== "undefined") try {
	var options = Object.defineProperty({}, "passive", { get: function() {
		passiveSupported = true;
		return true;
	} });
	window.addEventListener("test", options, options);
	window.removeEventListener("test", options, options);
} catch (err) {
	passiveSupported = false;
}
var nonPassive = passiveSupported ? { passive: false } : false;
// node_modules/react-remove-scroll/dist/es2015/handleScroll.js
var alwaysContainsScroll = function(node) {
	return node.tagName === "TEXTAREA";
};
var elementCanBeScrolled = function(node, overflow) {
	if (!(node instanceof Element)) return false;
	var styles = window.getComputedStyle(node);
	return styles[overflow] !== "hidden" && !(styles.overflowY === styles.overflowX && !alwaysContainsScroll(node) && styles[overflow] === "visible");
};
var elementCouldBeVScrolled = function(node) {
	return elementCanBeScrolled(node, "overflowY");
};
var elementCouldBeHScrolled = function(node) {
	return elementCanBeScrolled(node, "overflowX");
};
var locationCouldBeScrolled = function(axis, node) {
	var ownerDocument = node.ownerDocument;
	var current = node;
	do {
		if (typeof ShadowRoot !== "undefined" && current instanceof ShadowRoot) current = current.host;
		if (elementCouldBeScrolled(axis, current)) {
			var _a = getScrollVariables(axis, current);
			if (_a[1] > _a[2]) return true;
		}
		current = current.parentNode;
	} while (current && current !== ownerDocument.body);
	return false;
};
var getVScrollVariables = function(_a) {
	return [
		_a.scrollTop,
		_a.scrollHeight,
		_a.clientHeight
	];
};
var getHScrollVariables = function(_a) {
	return [
		_a.scrollLeft,
		_a.scrollWidth,
		_a.clientWidth
	];
};
var elementCouldBeScrolled = function(axis, node) {
	return axis === "v" ? elementCouldBeVScrolled(node) : elementCouldBeHScrolled(node);
};
var getScrollVariables = function(axis, node) {
	return axis === "v" ? getVScrollVariables(node) : getHScrollVariables(node);
};
var getDirectionFactor = function(axis, direction) {
	/**
	* If the element's direction is rtl (right-to-left), then scrollLeft is 0 when the scrollbar is at its rightmost position,
	* and then increasingly negative as you scroll towards the end of the content.
	* @see https://developer.mozilla.org/en-US/docs/Web/API/Element/scrollLeft
	*/
	return axis === "h" && direction === "rtl" ? -1 : 1;
};
var handleScroll = function(axis, endTarget, event, sourceDelta, noOverscroll) {
	var directionFactor = getDirectionFactor(axis, window.getComputedStyle(endTarget).direction);
	var delta = directionFactor * sourceDelta;
	var target = event.target;
	var targetInLock = endTarget.contains(target);
	var shouldCancelScroll = false;
	var isDeltaPositive = delta > 0;
	var availableScroll = 0;
	var availableScrollTop = 0;
	do {
		if (!target) break;
		var _a = getScrollVariables(axis, target), position = _a[0];
		var elementScroll = _a[1] - _a[2] - directionFactor * position;
		if (position || elementScroll) {
			if (elementCouldBeScrolled(axis, target)) {
				availableScroll += elementScroll;
				availableScrollTop += position;
			}
		}
		var parent_1 = target.parentNode;
		target = parent_1 && parent_1.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? parent_1.host : parent_1;
	} while (!targetInLock && target !== document.body || targetInLock && (endTarget.contains(target) || endTarget === target));
	if (isDeltaPositive && (noOverscroll && Math.abs(availableScroll) < 1 || !noOverscroll && delta > availableScroll)) shouldCancelScroll = true;
	else if (!isDeltaPositive && (noOverscroll && Math.abs(availableScrollTop) < 1 || !noOverscroll && -delta > availableScrollTop)) shouldCancelScroll = true;
	return shouldCancelScroll;
};
// node_modules/react-remove-scroll/dist/es2015/SideEffect.js
var getTouchXY = function(event) {
	return "changedTouches" in event ? [event.changedTouches[0].clientX, event.changedTouches[0].clientY] : [0, 0];
};
var getDeltaXY = function(event) {
	return [event.deltaX, event.deltaY];
};
var extractRef = function(ref) {
	return ref && "current" in ref ? ref.current : ref;
};
var deltaCompare = function(x, y) {
	return x[0] === y[0] && x[1] === y[1];
};
var generateStyle = function(id) {
	return "\n  .block-interactivity-".concat(id, " {pointer-events: none;}\n  .allow-interactivity-").concat(id, " {pointer-events: all;}\n");
};
var idCounter = 0;
var lockStack = [];
function RemoveScrollSideCar(props) {
	var shouldPreventQueue = import_react.useRef([]);
	var touchStartRef = import_react.useRef([0, 0]);
	var activeAxis = import_react.useRef();
	var id = import_react.useState(idCounter++)[0];
	var Style = import_react.useState(styleSingleton)[0];
	var lastProps = import_react.useRef(props);
	import_react.useEffect(function() {
		lastProps.current = props;
	}, [props]);
	import_react.useEffect(function() {
		if (props.inert) {
			document.body.classList.add("block-interactivity-".concat(id));
			var allow_1 = __spreadArray([props.lockRef.current], (props.shards || []).map(extractRef), true).filter(Boolean);
			allow_1.forEach(function(el) {
				return el.classList.add("allow-interactivity-".concat(id));
			});
			return function() {
				document.body.classList.remove("block-interactivity-".concat(id));
				allow_1.forEach(function(el) {
					return el.classList.remove("allow-interactivity-".concat(id));
				});
			};
		}
	}, [
		props.inert,
		props.lockRef.current,
		props.shards
	]);
	var shouldCancelEvent = import_react.useCallback(function(event, parent) {
		if ("touches" in event && event.touches.length === 2 || event.type === "wheel" && event.ctrlKey) return !lastProps.current.allowPinchZoom;
		var touch = getTouchXY(event);
		var touchStart = touchStartRef.current;
		var deltaX = "deltaX" in event ? event.deltaX : touchStart[0] - touch[0];
		var deltaY = "deltaY" in event ? event.deltaY : touchStart[1] - touch[1];
		var currentAxis;
		var target = event.target;
		var moveDirection = Math.abs(deltaX) > Math.abs(deltaY) ? "h" : "v";
		if ("touches" in event && moveDirection === "h" && target.type === "range") return false;
		var selection = window.getSelection();
		var anchorNode = selection && selection.anchorNode;
		if (anchorNode ? anchorNode === target || anchorNode.contains(target) : false) return false;
		var canBeScrolledInMainDirection = locationCouldBeScrolled(moveDirection, target);
		if (!canBeScrolledInMainDirection) return true;
		if (canBeScrolledInMainDirection) currentAxis = moveDirection;
		else {
			currentAxis = moveDirection === "v" ? "h" : "v";
			canBeScrolledInMainDirection = locationCouldBeScrolled(moveDirection, target);
		}
		if (!canBeScrolledInMainDirection) return false;
		if (!activeAxis.current && "changedTouches" in event && (deltaX || deltaY)) activeAxis.current = currentAxis;
		if (!currentAxis) return true;
		var cancelingAxis = activeAxis.current || currentAxis;
		return handleScroll(cancelingAxis, parent, event, cancelingAxis === "h" ? deltaX : deltaY, true);
	}, []);
	var shouldPrevent = import_react.useCallback(function(_event) {
		var event = _event;
		if (!lockStack.length || lockStack[lockStack.length - 1] !== Style) return;
		var delta = "deltaY" in event ? getDeltaXY(event) : getTouchXY(event);
		var sourceEvent = shouldPreventQueue.current.filter(function(e) {
			return e.name === event.type && (e.target === event.target || event.target === e.shadowParent) && deltaCompare(e.delta, delta);
		})[0];
		if (sourceEvent && sourceEvent.should) {
			if (event.cancelable) event.preventDefault();
			return;
		}
		if (!sourceEvent) {
			var shardNodes = (lastProps.current.shards || []).map(extractRef).filter(Boolean).filter(function(node) {
				return node.contains(event.target);
			});
			if (shardNodes.length > 0 ? shouldCancelEvent(event, shardNodes[0]) : !lastProps.current.noIsolation) {
				if (event.cancelable) event.preventDefault();
			}
		}
	}, []);
	var shouldCancel = import_react.useCallback(function(name, delta, target, should) {
		var event = {
			name,
			delta,
			target,
			should,
			shadowParent: getOutermostShadowParent(target)
		};
		shouldPreventQueue.current.push(event);
		setTimeout(function() {
			shouldPreventQueue.current = shouldPreventQueue.current.filter(function(e) {
				return e !== event;
			});
		}, 1);
	}, []);
	var scrollTouchStart = import_react.useCallback(function(event) {
		touchStartRef.current = getTouchXY(event);
		activeAxis.current = void 0;
	}, []);
	var scrollWheel = import_react.useCallback(function(event) {
		shouldCancel(event.type, getDeltaXY(event), event.target, shouldCancelEvent(event, props.lockRef.current));
	}, []);
	var scrollTouchMove = import_react.useCallback(function(event) {
		shouldCancel(event.type, getTouchXY(event), event.target, shouldCancelEvent(event, props.lockRef.current));
	}, []);
	import_react.useEffect(function() {
		lockStack.push(Style);
		props.setCallbacks({
			onScrollCapture: scrollWheel,
			onWheelCapture: scrollWheel,
			onTouchMoveCapture: scrollTouchMove
		});
		document.addEventListener("wheel", shouldPrevent, nonPassive);
		document.addEventListener("touchmove", shouldPrevent, nonPassive);
		document.addEventListener("touchstart", scrollTouchStart, nonPassive);
		return function() {
			lockStack = lockStack.filter(function(inst) {
				return inst !== Style;
			});
			document.removeEventListener("wheel", shouldPrevent, nonPassive);
			document.removeEventListener("touchmove", shouldPrevent, nonPassive);
			document.removeEventListener("touchstart", scrollTouchStart, nonPassive);
		};
	}, []);
	var removeScrollBar = props.removeScrollBar, inert = props.inert;
	return import_react.createElement(import_react.Fragment, null, inert ? import_react.createElement(Style, { styles: generateStyle(id) }) : null, removeScrollBar ? import_react.createElement(RemoveScrollBar, {
		noRelative: props.noRelative,
		gapMode: props.gapMode
	}) : null);
}
function getOutermostShadowParent(node) {
	var shadowParent = null;
	while (node !== null) {
		if (node instanceof ShadowRoot) {
			shadowParent = node.host;
			node = node.host;
		}
		node = node.parentNode;
	}
	return shadowParent;
}
// node_modules/react-remove-scroll/dist/es2015/sidecar.js
var sidecar_default = exportSidecar(effectCar, RemoveScrollSideCar);
// node_modules/react-remove-scroll/dist/es2015/Combination.js
var ReactRemoveScroll = import_react.forwardRef(function(props, ref) {
	return import_react.createElement(RemoveScroll, __assign({}, props, {
		ref,
		sideCar: sidecar_default
	}));
});
ReactRemoveScroll.classNames = RemoveScroll.classNames;
export { DismissableLayer, DismissableLayerBranch, FocusScope, FocusScopeBranchProvider, Portal, PortalRegistryProvider, Presence, ReactRemoveScroll, composeEventHandlers, createUntabbableRadioCheck, findVisible, getNextTabbableCandidates, getOwnerDocument, getOwnerWindow, getRootActiveElement, hideOthers, isDOMElement, isFrame, isNode, isRadioInputElement, isShadowRoot, isTabbableCandidate, isVisible, useCallbackRef$1 as useCallbackRef, useControllableState, useDismissableLayerSurface, useFocusGuards, useFocusScopeBranch, useFocusScopeBranchRegistry, useFocusScopeTabBoundary, useId, usePortalRegistry, warning, wrapArray };
