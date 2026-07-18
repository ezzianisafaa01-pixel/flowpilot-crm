
/*
  FLOWPILOT CRM — GTM LOADER
  Replace GTM-XXXXXXX below with your own Google Tag Manager container ID.
  Example: GTM-ABC1234

  This single loader is used on every page so you only edit the ID once.
  For a real production website, use Google's official <head> and <noscript>
  snippets exactly as provided by Google Tag Manager.
*/
window.FLOWPILOT_GTM_ID = "GTM-TVKH5Z2H";

(function loadGTM(w, d, s, l, i) {
  if (!i || i === "GTM-XXXXXXX") {
    console.info(
      "FlowPilot tracking lab: add your GTM container ID in assets/gtm-loader.js"
    );
    return;
  }

  w[l] = w[l] || [];
  w[l].push({
    "gtm.start": new Date().getTime(),
    event: "gtm.js"
  });

  var firstScript = d.getElementsByTagName(s)[0];
  var gtmScript = d.createElement(s);
  var dataLayerParam = l !== "dataLayer" ? "&l=" + l : "";

  gtmScript.async = true;
  gtmScript.src =
    "https://www.googletagmanager.com/gtm.js?id=" + i + dataLayerParam;

  firstScript.parentNode.insertBefore(gtmScript, firstScript);
})(window, document, "script", "dataLayer", window.FLOWPILOT_GTM_ID);
