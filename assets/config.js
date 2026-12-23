/* Demo config for the fictional Northside Plumbing & Heating business. */
window.TradeQuoteConfig = {
  "business": {
    "name": "Northside Plumbing & Heating",
    "email": "bookings@northsideplumbing.example",
    "phone": "(555) 014-0199",
    "website": "",
    "currency": "USD",
    "locale": "en-US"
  },
  "services": [
    {
      "id": "drain-unblock",
      "name": "Drain unblocking",
      "description": "Blocked sink, bath, shower or toilet drain cleared.",
      "unit": "jobs",
      "min": 120,
      "max": 220
    },
    {
      "id": "tap-toilet-repair",
      "name": "Tap or toilet repair",
      "description": "Dripping taps, running cisterns, leaking valves and seals.",
      "unit": "jobs",
      "min": 90,
      "max": 180
    },
    {
      "id": "water-heater-service",
      "name": "Water heater service",
      "description": "Annual service, thermostat or element check.",
      "unit": "jobs",
      "min": 140,
      "max": 260
    },
    {
      "id": "leak-investigation",
      "name": "Leak investigation",
      "description": "Tracing hidden leaks, billed per hour.",
      "unit": "hours",
      "min": 65,
      "max": 110
    },
    {
      "id": "fixture-installation",
      "name": "New fixture installation",
      "description": "Replace or fit a tap, toilet, basin or shower mixer.",
      "unit": "jobs",
      "min": 150,
      "max": 320
    }
  ],
  "urgency": {
    "standard": {
      "label": "Standard — within 2 weeks",
      "min": 1,
      "max": 1
    },
    "soon": {
      "label": "Soon — within 48 hours",
      "min": 1.15,
      "max": 1.25
    },
    "emergency": {
      "label": "Emergency — same day",
      "min": 1.5,
      "max": 1.8
    }
  },
  "addons": [
    {
      "id": "parts",
      "name": "Replacement parts allowance",
      "description": "Common washers, seals and fittings.",
      "min": 20,
      "max": 75
    },
    {
      "id": "removal",
      "name": "Old fixture removal and disposal",
      "description": "Take away the replaced item.",
      "min": 25,
      "max": 45
    },
    {
      "id": "cctv",
      "name": "CCTV drain survey",
      "description": "Camera inspection with a written report.",
      "min": 90,
      "max": 140
    }
  ],
  "quantity": {
    "label": "Hours or units of work",
    "min": 1,
    "max": 12,
    "default": 1
  },
  "disclaimer": "This is an estimate range, not a binding quote. The final price depends on an on-site assessment.",
  "endpoint": ""
};
