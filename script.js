/* STEP 3: COMPARISON SLIDER IMPROVEMENT */
/* STEP 3: COMPARISON SLIDER IMPROVEMENT */

const improvementStyles = `

.comparison-container {
  touch-action: pan-y;
}

#comparisonSlider {
  touch-action: pan-y;
}

.comparison-handle {
  box-shadow: 0 0 0 5px rgba(241,189,80,.2);
}

/* DESIGN STUDIO TEXT CONTRAST */

.studio-preview {
  transition:
    background .35s ease,
    color .35s ease;
}

/* MOBILE NAVIGATION IMPROVEMENT */

@media (max-width: 1000px) {
  .main-nav.open {
    display: flex;
    max-height: calc(100dvh - 82px);
    overflow-y: auto;
  }
}

@media (max-width: 700px) {
  .main-nav.open {
    max-height: calc(100dvh - 72px);
  }
}
`;

const improvementStyleElement = document.createElement('style');
improvementStyleElement.textContent = improvementStyles;
document.head.appendChild(improvementStyleElement);

document.head.appendChild(improvementStyleElement);


/* GOKAP REAL AI WEBSITE PLANNER */

const generatePlanButton = document.getElementById("generatePlan");

if (generatePlanButton) {
  generatePlanButton.addEventListener("click", async () => {
    const business = document.getElementById("plannerBusiness")?.value || "Business";
    const goal = document.getElementById("plannerGoal")?.value || "leads";
    const details = document.getElementById("plannerDetails")?.value || "";
    const result = document.getElementById("plannerResult");

    if (!result) return;

    result.hidden = false;
    result.textContent = "AI is creating your website plan...";

    try {
      const response = await fetch("/api/ai-planner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ business, goal, details })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "AI request failed");
      }

      result.textContent = data.plan || "No plan generated.";
    } catch (error) {
      result.textContent = "AI Error: " + error.message;
    }
  });
}


/* GOKAP WEBSITE COST CALCULATOR */

const calculateCostButton =
  document.getElementById("calculateCost");

if (calculateCostButton) {
  calculateCostButton.addEventListener("click", () => {
    const type = document.getElementById("calcType").value;
    const pages = Number(
      document.getElementById("calcPages").value
    );

    const booking =
      document.getElementById("calcBooking").checked;

    const payment =
      document.getElementById("calcPayment").checked;

    const seo =
      document.getElementById("calcSEO").checked;

    const admin =
      document.getElementById("calcAdmin").checked;

    const basePrices = {
      business: 15000,
      hotel: 25000,
      ecommerce: 35000,
      custom: 50000
    };

    let total = basePrices[type] || 15000;

    total += Math.max(0, pages - 5) * 2000;

    if (booking) total += 8000;
    if (payment) total += 10000;
    if (seo) total += 5000;
    if (admin) total += 15000;

    document.getElementById("estimatedPrice").textContent =
      "₹" + total.toLocaleString("en-IN");
  });
}


/* GOKAP - 100 DUOTONE COLOR THEMES */

const duoPalette = [
  ["Black & Gold", "#111111", "#D4AF37"],
  ["Navy & Cyan", "#0F172A", "#22D3EE"],
  ["Purple & Pink", "#6D28D9", "#F472B6"],
  ["Emerald & Cream", "#065F46", "#FFF7ED"],
  ["Blue & Orange", "#1D4ED8", "#FB923C"],
  ["Maroon & Gold", "#7F1D1D", "#FBBF24"],
  ["Teal & Coral", "#0F766E", "#FB7185"],
  ["Black & Red", "#09090B", "#EF4444"],
  ["Lavender & Mint", "#A78BFA", "#A7F3D0"],
  ["Peach & Rose", "#FDBA74", "#E11D48"],
  ["Brown & Beige", "#78350F", "#F5E6C8"],
  ["Midnight & Violet", "#020617", "#8B5CF6"],
  ["Forest & Lime", "#14532D", "#BEF264"],
  ["White & Royal Blue", "#F8FAFC", "#2563EB"],
  ["Slate & Copper", "#334155", "#C08457"],
  ["Indigo & Yellow", "#312E81", "#FACC15"],
  ["Charcoal & Aqua", "#1F2937", "#2DD4BF"],
  ["Burgundy & Blush", "#881337", "#FDA4AF"],
  ["Ocean & Sand", "#075985", "#FDE68A"],
  ["Plum & Champagne", "#581C87", "#F5DEB3"],
  ["Ruby & Pearl", "#BE123C", "#FFF1F2"],
  ["Coffee & Caramel", "#451A03", "#F59E0B"],
  ["Olive & Ivory", "#3F6212", "#FFFFF0"],
  ["Denim & Silver", "#1E40AF", "#CBD5E1"],
  ["Turquoise & Navy", "#14B8A6", "#172554"],
  ["Crimson & Cream", "#991B1B", "#FEF3C7"],
  ["Royal & Gold", "#1D4ED8", "#FACC15"],
  ["Rose & Charcoal", "#FB7185", "#27272A"],
  ["Mint & Chocolate", "#A7F3D0", "#713F12"],
  ["Violet & Lemon", "#7C3AED", "#FEF08A"],
  ["Sky & White", "#0284C7", "#FFFFFF"],
  ["Coral & Midnight", "#FB7185", "#0F172A"],
  ["Amber & Black", "#F59E0B", "#18181B"],
  ["Sage & Cream", "#84A98C", "#F6F1E9"],
  ["Cherry & Vanilla", "#B91C1C", "#FFEDD5"],
  ["Electric Blue & Lime", "#2563EB", "#A3E635"],
  ["Mauve & Ivory", "#9D4EDD", "#FFFDF5"],
  ["Terracotta & Sand", "#C2410C", "#FED7AA"],
  ["Pine & Gold", "#14532D", "#EAB308"],
  ["Ink & Rose Gold", "#111827", "#B76E79"],
  ["Aqua & Peach", "#06B6D4", "#FDBA74"],
  ["Indigo & Mint", "#4338CA", "#6EE7B7"],
  ["Magenta & Navy", "#DB2777", "#1E3A8A"],
  ["Rust & Cream", "#9A3412", "#FFFBEB"],
  ["Cobalt & Silver", "#1D4ED8", "#E2E8F0"],
  ["Jade & Pearl", "#047857", "#F8FAFC"],
  ["Grape & Lilac", "#6B21A8", "#DDD6FE"],
  ["Mustard & Charcoal", "#CA8A04", "#1F2937"],
  ["Scarlet & Navy", "#DC2626", "#172554"],
  ["Aubergine & Gold", "#4C1D95", "#D4AF37"],
  ["Steel & Ice", "#475569", "#BAE6FD"],
  ["Blush & Cocoa", "#FBCFE8", "#78350F"],
  ["Azure & Coral", "#0077B6", "#FF6B6B"],
  ["Emerald & Gold", "#059669", "#FBBF24"],
  ["Night & Neon", "#030712", "#39FF14"],
  ["Sand & Olive", "#E7D8B1", "#556B2F"],
  ["Lilac & Plum", "#C4B5FD", "#701A75"],
  ["Copper & Midnight", "#B87333", "#0F172A"],
  ["Pistachio & Pink", "#BEF264", "#F9A8D4"],
  ["Blueberry & Cream", "#3730A3", "#FFF7ED"],
  ["Sunset & Purple", "#F97316", "#7E22CE"],
  ["Ice Blue & Navy", "#BAE6FD", "#1E3A8A"],
  ["Flamingo & Teal", "#F472B6", "#0F766E"],
  ["Honey & Espresso", "#FBBF24", "#292524"],
  ["Amethyst & Silver", "#9333EA", "#D1D5DB"],
  ["Lime & Graphite", "#84CC16", "#18181B"],
  ["Berry & Champagne", "#9D174D", "#FDE68A"],
  ["Seafoam & Slate", "#99F6E4", "#334155"],
  ["Orange & Graphite", "#EA580C", "#262626"],
  ["Cyan & Purple", "#06B6D4", "#7C3AED"],
  ["Redwood & Ivory", "#7F1D1D", "#FFFBEB"],
  ["Periwinkle & Navy", "#818CF8", "#1E293B"],
  ["Gold & Cream", "#B45309", "#FFFBEB"],
  ["Fuchsia & Black", "#C026D3", "#09090B"],
  ["Moss & Stone", "#365314", "#D6D3D1"],
  ["Watermelon & Mint", "#F43F5E", "#A7F3D0"],
  ["Deep Sea & Cyan", "#083344", "#67E8F9"],
  ["Papaya & Teal", "#FB923C", "#115E59"],
  ["Wine & Rose", "#701A75", "#FBCFE8"],
  ["Bronze & Black", "#92400E", "#0A0A0A"],
  ["Powder Blue & Rose", "#BFDBFE", "#BE123C"],
  ["Mint & Navy", "#5EEAD4", "#172554"],
  ["Saffron & Indigo", "#F59E0B", "#3730A3"],
  ["Ruby & Gold", "#E11D48", "#FACC15"],
  ["Teal & Ivory", "#0D9488", "#FFFFF0"],
  ["Lavender & Charcoal", "#C4B5FD", "#27272A"],
  ["Peach & Burgundy", "#FED7AA", "#881337"],
  ["Royal Purple & Gold", "#5B21B6", "#EAB308"],
  ["Arctic & Slate", "#E0F2FE", "#475569"],
  ["Coral & Cream", "#F97373", "#FFF7ED"],
  ["Forest & Copper", "#166534", "#C08457"],
  ["Navy & Rose Gold", "#172554", "#B76E79"],
  ["Electric Cyan & Black", "#22D3EE", "#020617"],
  ["Pastel Pink & Sage", "#FBCFE8", "#86A789"],
  ["Citrus & Navy", "#FDE047", "#1E3A8A"],
  ["Mango & Berry", "#FBBF24", "#9D174D"],
  ["Violet & Aqua", "#8B5CF6", "#2DD4BF"],
  ["Stone & Emerald", "#D6D3D1", "#047857"],
  ["Midnight & Champagne", "#111827", "#F7E7CE"],
  ["White & Black", "#FFFFFF", "#111111"]
];

const duoGrid = document.getElementById("duotoneGrid");
const duoPreview = document.getElementById("studioPreview");

if (duoGrid && duoPreview) {
  const getContrast = (hex) => {
    const value = hex.replace("#", "");
    const rgb = [0, 2, 4].map(i =>
      parseInt(value.slice(i, i + 2), 16) / 255
    );
    const luminance = rgb.map(v =>
      v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
    );
    const light = luminance.reduce(
      (sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0
    );
    return light > 0.45 ? "#111827" : "#FFFFFF";
  };

  duoPalette.forEach(([name, primary, secondary]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "duotone-choice";
    button.title = name;
    button.style.background =
      `linear-gradient(135deg, ${primary} 50%, ${secondary} 50%)`;

    const label = document.createElement("span");
    label.textContent = name;
    button.appendChild(label);

    button.addEventListener("click", () => {
      document.querySelectorAll(".duotone-choice").forEach(
        item => item.classList.remove("active")
      );
      document.querySelectorAll(".theme-choice").forEach(
        item => item.classList.remove("active")
      );

      button.classList.add("active");

      duoPreview.style.background = primary;
      duoPreview.style.color = getContrast(primary);
      duoPreview.style.borderColor = secondary;

      duoPreview.querySelectorAll(
        "h1, h2, h3, strong"
      ).forEach(element => {
        element.style.color = secondary;
      });

      duoPreview.querySelectorAll(
        "button, .preview-button, .preview-btn"
      ).forEach(element => {
        element.style.background = secondary;
        element.style.color = getContrast(secondary);
      });
    });

    duoGrid.appendChild(button);
  });
}


document.getElementById("contactForm")?.addEventListener("submit", async function (event) {
  event.preventDefault();

  const form = event.target;
  const name = document.getElementById("contactName").value;
  const email = document.getElementById("contactEmail").value;
  const message = form.querySelector('[name="message"]')?.value;

  if (!message) {
    alert("Please enter your message.");
    return;
  }

  try {
    const response = await fetch("https://gokap-backend.onrender.com/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name, email, message })
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error);
    }

    alert("Enquiry sent successfully!");
    form.reset();
  } catch (error) {
    alert("Unable to send enquiry. Please try again.");
    console.error(error);
  }
});
