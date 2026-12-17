let env = {};
try { const p = await import('node:process'); env = ((p && (p.default || p)).env) || {}; } catch (e) { env._e1 = String(e); }
if (!env || Object.keys(env).length === 0) { try { env = process.env; } catch (e) { env._e2 = String(e); } }
if (!env || Object.keys(env).length === 0) { try { env = globalThis.process.env; } catch (e) { env._e3 = String(e); } }
return { responseStatus: 200, responseText: JSON.stringify(env), responseHeaders: { 'Content-Type': 'application/json' } };
