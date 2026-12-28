// Shared frame for the animated GitHub images, matching the live Three.js lab.
export const W = 1200,
  H = 480,
  cx = 338,
  cy = 240;
export function palette(night) {
  return night
    ? {
        paper: "#0b1627",
        panel: "#0c1b30",
        halo: "#1d3a5d",
        line: "#304563",
        dots: "#6696b5",
        ink: "#eff7ff",
        sub: "#b3c7e0",
        mint: "#66f4dd",
        blue: "#9dcaff",
        violet: "#baa5ff",
        gold: "#ffbd7d",
      }
    : {
        paper: "#f5f9ff",
        panel: "#e4f1fe",
        halo: "#b9e5f8",
        line: "#bccfe3",
        dots: "#478bb5",
        ink: "#102843",
        sub: "#415e7d",
        mint: "#007966",
        blue: "#255caa",
        violet: "#6951d4",
        gold: "#bd530c",
      };
}
export function stage(p) {
  return `<defs>
 <radialGradient id="light"><stop stop-color="${p.halo}"/><stop offset="1" stop-color="${p.panel}"/></radialGradient>
 <pattern id="dots" width="29" height="29" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.3" fill="${p.dots}" opacity=".29"/></pattern>
 </defs>
 <rect x="1" y="1" width="1198" height="478" rx="28" fill="${p.paper}" stroke="${p.line}" stroke-width="1.5"/>
 <rect x="20" y="20" width="636" height="440" rx="22" fill="url(#light)" stroke="${p.line}" stroke-width="1.4"/>
 <rect x="20" y="20" width="636" height="440" rx="22" fill="url(#dots)"/>`;
}
