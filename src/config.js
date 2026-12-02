// Edit business details here. Every component reads from this file.
export const BUSINESS = {
  name: "Dayanara's Janitorial Service",
  email: "dayanarasjan891@gmail.com",
  phoneDisplay: "(555) 000-0000", // PLACEHOLDER: replace with real number
  phoneTel: "+15550000000",       // PLACEHOLDER: replace with real number
  facebookUrl: "",                // PLACEHOLDER: add Facebook URL when provided
};

// Form destination. Override with VITE_FORM_ENDPOINT in .env.local or your host's env settings.
export const FORM_ENDPOINT =
  import.meta.env.VITE_FORM_ENDPOINT ||
  `https://formsubmit.co/ajax/${BUSINESS.email}`;

export const SERVICES = {
  commercial: [
    { title: "Office Cleaning", text: "Regular cleaning for offices, reception areas, and workspaces, scheduled around your business hours." },
    { title: "Floor Maintenance", text: "Care for hard and soft floor surfaces to keep them clean, safe, and presentable." },
    { title: "Common Area Cleaning", text: "Cleaning for lobbies, hallways, break rooms, and other shared spaces." },
    { title: "Building Cleaning", text: "Cleaning for multi-area buildings, tailored to the size and needs of the property." },
    { title: "Commercial Bathroom Cleaning", text: "Thorough cleaning and sanitizing of restrooms for businesses and public-facing facilities." },
  ],
  residential: [
    { title: "Residential Cleaning", text: "Professional cleaning for homes, tailored to your schedule and the areas you want covered." },
  ],
};
