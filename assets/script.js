
window.dataLayer = window.dataLayer || [];

const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term"
];

function getPageType() {
  return document.body.dataset.pageType || "other";
}

function captureUtmParameters() {
  const params = new URLSearchParams(window.location.search);
  const captured = {};

  UTM_KEYS.forEach((key) => {
    const value = params.get(key);

    if (value) {
      sessionStorage.setItem(key, value);
      captured[key] = value;
    }
  });

  return captured;
}

function getStoredUtms() {
  const values = {};

  UTM_KEYS.forEach((key) => {
    const value = sessionStorage.getItem(key);

    if (value) {
      values[key] = value;
    }
  });

  return values;
}

function populateHiddenUtmFields() {
  const utms = getStoredUtms();

  UTM_KEYS.forEach((key) => {
    const field = document.querySelector(`[name="${key}"]`);

    if (field) {
      field.value = utms[key] || "";
    }
  });
}

function pushPageContext() {
  window.dataLayer.push({
    event: "page_context",
    page_type: getPageType(),
    page_title_clean: document.title.replace(" | FlowPilot CRM", ""),
    ...getStoredUtms()
  });
}

function bindDemoForm() {
  const form = document.querySelector("#demo-form");

  if (!form) {
    return;
  }

  const status = document.querySelector("#form-status");

  form.addEventListener("focusin", () => {
    if (form.dataset.started === "true") {
      return;
    }

    form.dataset.started = "true";

    window.dataLayer.push({
      event: "form_started",
      form_type: "demo_request",
      form_name: "main_demo_form",
      form_location: "demo_page"
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      status.className = "form-status error";
      status.textContent =
        "Merci de compléter correctement les champs obligatoires.";
      form.reportValidity();

      window.dataLayer.push({
        event: "form_error",
        form_type: "demo_request",
        error_type: "validation_error"
      });

      return;
    }

    const formData = new FormData(form);
    const companySize = formData.get("company_size") || "unknown";
    const roleLevel = formData.get("role_level") || "unknown";

    /*
      Important:
      No first name, surname, email address or phone number is sent to dataLayer.
      Only non-identifying marketing parameters are pushed.
    */
    window.dataLayer.push({
      event: "form_success",
      form_type: "demo_request",
      form_name: "main_demo_form",
      lead_type: "demo",
      company_size: companySize,
      role_level: roleLevel,
      ...getStoredUtms()
    });

    status.className = "form-status success";
    status.textContent =
      "Formulaire validé. Redirection vers la page de confirmation…";

    window.setTimeout(() => {
      window.location.href = "merci-demo.html";
    }, 700);
  });
}

function bindGuideDownload() {
  const guideLink = document.querySelector("#download-guide");

  if (!guideLink) {
    return;
  }

  guideLink.addEventListener("click", () => {
    window.dataLayer.push({
      event: "resource_click",
      resource_name: "guide-pipeline-b2b",
      resource_type: "guide_zip",
      funnel_stage: "consideration"
    });
  });
}

function bindPricingCtas() {
  const pricingButtons = document.querySelectorAll("[data-plan]");

  pricingButtons.forEach((button) => {
    button.addEventListener("click", () => {
      window.dataLayer.push({
        event: "pricing_cta_click",
        plan_name: button.dataset.plan,
        cta_location: "pricing_page"
      });
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  captureUtmParameters();
  populateHiddenUtmFields();
  pushPageContext();
  bindDemoForm();
  bindGuideDownload();
  bindPricingCtas();
});
