export default {
  async fetch(request, env) {
    const response = await fetch(
      "https://api.github.com/repos/LeeHansonn/LScriptHK/contents/main.lua",
      {
        headers: {
          Authorization: `Bearer ${env.GITHUB_TOKEN}`,
          Accept: "application/vnd.github.raw+json",
          "User-Agent": "LScriptHK"
        }
      }
    );

    if (!response.ok) {
      return new Response("Failed to fetch script", {
        status: response.status
      });
    }

    const script = await response.text();

    return new Response(script, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store"
      }
    });
  }
};
