import { createMiddleware, getRequest, recordErrorResponse, recordFunctionError, recordRequestError, setResponseStatus } from "./ssr.mjs";
import { isNotFound, isPromise, isRedirect } from "../_libs/@tanstack/react-router+[...].mjs";
import { createClientFromRequest, getAccessToken } from "../_libs/@base44/sdk.mjs";
// node_modules/.nitro/vite/services/ssr/assets/start-DS7wz51x.js
function dedupeSerializationAdapters(deduped, serializationAdapters) {
	for (let i = 0, len = serializationAdapters.length; i < len; i++) {
		const current = serializationAdapters[i];
		if (!deduped.has(current)) {
			deduped.add(current);
			if (current.extends) dedupeSerializationAdapters(deduped, current.extends);
		}
	}
}
function dedupeOptions(options) {
	if (options.serializationAdapters) {
		const deduped = /* @__PURE__ */ new Set();
		dedupeSerializationAdapters(deduped, options.serializationAdapters);
		options.serializationAdapters = Array.from(deduped);
	}
	return options;
}
var createStart = (getOptions) => {
	return {
		getOptions: () => {
			const options = getOptions();
			return isPromise(options) ? Promise.resolve(options).then(dedupeOptions) : dedupeOptions(options);
		},
		createMiddleware
	};
};
var withGetBase44 = (next, request = getRequest()) => {
	let client;
	return next({ context: { getBase44: () => client ??= createClientFromRequest(request) } });
};
var authMiddleware = createMiddleware({ type: "function" }).client(async ({ next }) => {
	const token = typeof window === "undefined" ? null : getAccessToken();
	return next({ headers: token ? { Authorization: `Bearer ${token}` } : {} });
}).server(({ next }) => withGetBase44(next));
var base44RequestMiddleware = createMiddleware({ type: "request" }).server(({ next, request }) => withGetBase44(next, request));
var currentUser = (context) => context.getBase44().auth.me().catch((error) => {
	if (error?.status === 401 || error?.status === 403) return null;
	throw error;
});
createMiddleware({ type: "function" }).server(async ({ next, context }) => {
	const user = await currentUser(context);
	if (!user) {
		setResponseStatus(401);
		throw Object.assign(/* @__PURE__ */ new Error("Unauthorized"), {
			status: 401,
			code: "UNAUTHORIZED"
		});
	}
	return next({ context: { user } });
});
createMiddleware({ type: "request" }).server(async ({ next, context }) => {
	const user = await currentUser(context);
	if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });
	return next({ context: { user } });
});
var isControlFlow = (error) => error instanceof Response || isRedirect(error) || isNotFound(error);
var errorCaptureFunctionMiddleware = createMiddleware({ type: "function" }).server(async ({ next, serverFnMeta }) => {
	try {
		return await next();
	} catch (error) {
		if (!isControlFlow(error)) recordFunctionError(error, serverFnMeta);
		throw error;
	}
});
var errorCaptureRequestMiddleware = createMiddleware({ type: "request" }).server(async ({ next, request, handlerType }) => {
	let result;
	try {
		result = await next();
	} catch (error) {
		if (handlerType !== "serverFn" && !isControlFlow(error)) recordRequestError(request, error);
		throw error;
	}
	if (handlerType !== "serverFn") recordErrorResponse(request, result);
	return result;
});
var startInstance = createStart(() => ({
	requestMiddleware: [errorCaptureRequestMiddleware, base44RequestMiddleware],
	functionMiddleware: [errorCaptureFunctionMiddleware, authMiddleware]
}));
export { startInstance };
