const worker = {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === "/4f285c57012a2b13e32a2aed3a6063e1.txt") {
      return new Response("4f285c57012a2b13e32a2aed3a6063e1", {
        headers: { "content-type": "text/plain; charset=utf-8" }
      });
    }
    return fetch(request);
  }
};

export default worker;
