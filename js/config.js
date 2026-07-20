/**
 * TTC-UI Configuration Constants
 * Central place for API base URL, endpoints, and third-party keys.
 * Every page that makes an API call should load this file BEFORE its page script.
 */

const TTC_CONFIG = {
  // ---- Backend API ----
  API_BASE_URL: "https://ttc-gateway.runasp.net/api/ttc",
  // API_BASE_URL: "https://localhost:44318/api/ttc",

  // ---- Paystack ----
  // PAYSTACK_PUBLIC_KEY: "pk_test_1aaaf89cad8922f482442b132b16283c80870947",
  PAYSTACK_PUBLIC_KEY: "pk_live_a9c0e3f705882df1cbe7e7098a871870d5fa731b",

  // ---- Endpoint paths (relative to API_BASE_URL) ----
  ENDPOINTS: {
    UPCOMING_EVENTS:   "/events/upcoming",
    PAST_EVENTS:       "/events/past",
    EVENT_DETAIL:      "/events",          // append /{id}
    REGISTRATIONS:     "/eventregistrations",
    VERIFY_PAYMENT:    "/eventregistrations/verify/registration-payment", // append ?paymentReference=xxx
    GALLERY:           "/events/gallery"   // append ?eventId=xxx&mediaType=0|1
  },

  // ---- URL helpers ----

  // Build a full URL from an endpoint path.
  //   TTC_CONFIG.url("/events/upcoming")
  //   TTC_CONFIG.url(TTC_CONFIG.ENDPOINTS.EVENT_DETAIL, "123")  ->  .../events/123
  url(endpoint, id) {
    let path = endpoint;
    if (id !== undefined && id !== null) path += "/" + encodeURIComponent(id);
    return this.API_BASE_URL + path;
  },

  // Build a full URL with query-string params.
  //   TTC_CONFIG.urlWithQuery("/events/upcoming", { PageIndex: 1, PageSize: 10 })
  urlWithQuery(endpoint, params) {
    const base = this.API_BASE_URL + endpoint;
    if (!params) return base;
    const qs = new URLSearchParams(params).toString();
    return qs ? base + "?" + qs : base;
  },

  NEAREST_BUSTOPS:[
    "Wilmer",
    "Mile-Two",
    "Second Rainbow"
  ]
};