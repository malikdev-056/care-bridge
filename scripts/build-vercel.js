process.env.VERCEL = "1";

const { build } = await import("vite");
await build();
