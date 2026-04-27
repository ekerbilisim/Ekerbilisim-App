/**
 * Eker Bilisim Edge Localization Worker
 * This worker intercepts requests to app.ekerbilisim.com and ensures
 * the 'lang' parameter is present based on the visitor's country.
 */

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    
    // If 'lang' is already present, do nothing
    if (url.searchParams.has('lang')) {
      return fetch(request);
    }

    // Read Cloudflare's IP Country header
    const country = request.headers.get('CF-IPCountry');
    
    // Mapping country to language
    let lang = 'en';
    if (country === 'TR') lang = 'tr';
    if (country === 'DE' || country === 'AT' || country === 'CH') lang = 'de';

    // Append the lang parameter
    url.searchParams.set('lang', lang);

    // Redirect or Rewirite
    // For a seamless experience in a WebView, we use a 302 redirect
    return Response.redirect(url.toString(), 302);
  },
};
