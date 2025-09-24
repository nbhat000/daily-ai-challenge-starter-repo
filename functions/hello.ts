export async function onRequest(): Promise<Response> {
    return new Response(
        JSON.stringify({
            ok: true,
            message: "Hello from Cloudflare Pages Functions!",
            timestamp: new Date().toISOString()
        }),
        {
            headers: {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*',
                'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
                'Access-Control-Allow-Headers': 'Content-Type, Authorization',
            },
        }
    );
}
