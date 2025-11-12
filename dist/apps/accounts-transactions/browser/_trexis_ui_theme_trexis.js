import {
  lara_default
} from "./chunk-KXH7AYHC.js";
import {
  definePreset
} from "./chunk-MGKVIPYK.js";
import "./chunk-RVA4KI76.js";

// libs/ui/ui-theme-trexis/src/lib/theme.ts
var TREXIS_HEADER_SVG = `
<svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="30" height="0.664697" transform="matrix(-1 0 0 1 30 14.6677)" fill="white"/>
<rect width="30" height="0.664696" transform="matrix(4.37114e-08 1 1 -4.37114e-08 14.6899 0)" fill="white"/>
<path d="M20.0297 26.8538H25.1035L17.4927 15.0111L25.1035 3.14624H20.0297L15.0223 11.3331L10.1035 3.14624H5.02966L12.5297 15.0111L5.02966 26.8538H10.1035L15.0223 18.7112L20.0297 26.8538Z" fill="#009FB7"/>
</svg>

`.trim();
function dataUrl(svg) {
  return `url("data:image/svg+xml;utf8,${encodeURIComponent(svg)}")`;
}
var TREXIS_GREETING_CHART_SVG = `
<svg width="131" height="44" viewBox="0 0 131 44" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M76.689 43.5308H77.4632V0.000816345H76.689V43.5308Z" fill="white"/>
<path d="M0 21.3804H130.216V20.6062H0V21.3804Z" fill="white"/>
<path d="M16.3803 28.8591C15.8478 29.0958 15.1969 29.3325 14.4277 29.5692C13.6585 29.8059 12.8494 29.9241 12.0017 29.9241C11.4493 29.9241 10.9316 29.8549 10.4485 29.717C9.96493 29.5794 9.54101 29.3575 9.17631 29.0514C8.81109 28.7459 8.52034 28.3516 8.30355 27.868C8.08635 27.3849 7.97811 26.7983 7.97811 26.1077V21.3795H5.93677V18.3323H7.97811V14.1553H11.9426V18.3323H15.1969V21.3795H11.9426V24.7763C11.9426 25.3287 12.0854 25.7186 12.3715 25.945C12.6572 26.172 13.0076 26.2852 13.4219 26.2852C13.836 26.2852 14.24 26.2163 14.6348 26.0781C15.0291 25.9403 15.3448 25.822 15.5815 25.7231L16.3803 28.8591Z" fill="white"/>
<path d="M36.6604 17.6667C36.6604 17.6667 32.6968 17.6321 31.3942 21.3807V29.658H27.4299V14.1554H31.0689V17.6619C33.4236 13.701 36.6604 14.1554 36.6604 14.1554V17.6667Z" fill="white"/>
<path d="M55.6308 20.6062C55.5318 19.4643 55.1029 18.6905 54.3438 18.0032C53.5844 17.3162 52.6621 16.9722 51.5776 16.9722C51.0452 16.9722 50.5468 17.0644 50.0836 17.2481C49.62 17.4322 49.2108 17.6887 48.8558 18.0177C48.5008 18.3471 48.2095 18.7436 47.983 19.2082C47.7561 19.6728 47.6229 20.0451 47.5837 20.6062H55.6308ZM51.6072 29.9241C50.3646 29.9241 49.2404 29.7159 48.2345 29.2997C47.2286 28.8836 46.3706 28.3174 45.6606 27.6009C44.9505 26.8848 44.4032 26.0522 44.0187 25.1035C43.634 24.155 43.4417 23.1578 43.4417 22.1123C43.4417 21.0283 43.6289 20.0069 44.0038 19.0486C44.3783 18.0903 44.9209 17.2481 45.631 16.5221C46.3411 15.7961 47.2037 15.2204 48.2198 14.7942C49.2353 14.3686 50.3744 14.1553 51.6368 14.1553C52.8988 14.1553 54.0281 14.3686 55.0243 14.7942C56.02 15.2204 56.8683 15.7915 57.5687 16.5076C58.2685 17.2241 58.8011 18.0566 59.1663 19.005C59.531 19.9538 59.7136 20.8 59.7136 21.826C59.7136 22.0779 59.7085 22.3197 59.6988 22.552C59.6886 22.7843 59.6642 22.978 59.6248 23.1327H47.6428C47.702 23.7332 47.8499 24.2654 48.0866 24.73C48.3233 25.1946 48.6288 25.5917 49.0037 25.9207C49.3782 26.25 49.8025 26.5015 50.2759 26.6756C50.7493 26.8499 51.242 26.937 51.7552 26.937C52.5438 26.937 53.2884 26.7483 53.9889 26.3708C54.6887 25.9932 55.1672 25.495 55.4237 24.8753L58.826 25.9456C58.2537 27.1072 57.3417 28.061 56.0894 28.8061C54.8366 29.5515 53.3427 29.9241 51.6072 29.9241Z" fill="white"/>
<path d="M96.4751 14.155H100.439V18.0897H96.4751V14.155Z" fill="white"/>
<path d="M96.4751 20.606H100.439V29.6576H96.4751V20.606Z" fill="white"/>
<path d="M118.008 29.9241C116.706 29.9241 115.434 29.7212 114.191 29.3154C112.949 28.9096 111.884 28.3298 110.996 27.5762L112.475 25.1412C113.422 25.7985 114.344 26.2962 115.242 26.6341C116.139 26.9725 117.032 27.1415 117.919 27.1415C118.708 27.1415 119.329 26.9964 119.783 26.7066C120.237 26.4167 120.464 26.0014 120.464 25.4602C120.464 24.9193 120.197 24.523 119.665 24.2716C119.132 24.0209 118.264 23.7309 117.061 23.402C116.055 23.1316 115.197 22.8708 114.487 22.6194C113.777 22.3685 113.205 22.0832 112.771 21.7643C112.337 21.4454 112.021 21.0786 111.825 20.6628C111.627 20.2474 111.529 19.7498 111.529 19.17C111.529 18.3973 111.681 17.7016 111.987 17.0829C112.293 16.4646 112.722 15.938 113.274 15.5032C113.826 15.0684 114.472 14.7351 115.212 14.5032C115.952 14.2712 116.755 14.1553 117.623 14.1553C118.787 14.1553 119.876 14.3196 120.892 14.648C121.908 14.9768 122.84 15.5082 123.688 16.2424L122.091 18.5903C121.302 18.0106 120.537 17.5856 119.798 17.3148C119.058 17.0444 118.323 16.909 117.594 16.909C116.923 16.909 116.361 17.0444 115.907 17.3148C115.453 17.5856 115.227 18.0205 115.227 18.6193C115.227 18.8901 115.281 19.112 115.39 19.286C115.498 19.4599 115.671 19.6148 115.907 19.7498C116.144 19.8852 116.455 20.0157 116.839 20.1411C117.224 20.267 117.702 20.3974 118.274 20.5324C119.339 20.8033 120.251 21.0737 121.011 21.344C121.77 21.6149 122.391 21.9237 122.875 22.2716C123.358 22.6194 123.713 23.0207 123.94 23.4747C124.166 23.9288 124.28 24.4746 124.28 25.1123C124.28 26.6006 123.718 27.7745 122.594 28.6342C121.469 29.4943 119.941 29.9241 118.008 29.9241Z" fill="white"/>
<path d="M89.908 5.68028H83.4777L77.0763 16.2597L70.5472 5.68028H64.2656L73.9036 20.9935L64.2656 36.3068H70.5472L77.0763 25.7273L83.4777 36.3068H89.908L80.2815 20.9935L89.908 5.68028Z" fill="#009FB7"/>
</svg>
`.trim();
var TREXIS_CARD_VISUAL_SVG = `
<svg width="70" height="44" viewBox="0 0 70 44" fill="none" xmlns="http://www.w3.org/2000/svg">
<g opacity="0.5" clip-path="url(#clip0_952_1430)">
<rect width="70" height="44" fill="white"/>
<rect width="70" height="44" rx="3" fill="#9A9A9A"/>
<path fill-rule="evenodd" clip-rule="evenodd" d="M-11.2895 13.037H2.30809C4.15116 13.1058 5.6467 13.6958 6.13335 15.7795L9.08847 30.7694L9.99374 35.2842L18.2705 13.037H27.2072L13.923 45.6274H4.98582L-2.54696 17.2792C-5.14597 15.7625 -8.11218 14.5427 -11.4286 13.6962L-11.2895 13.037Z" fill="white" fill-opacity="0.1"/>
<rect x="3.26531" y="13.037" width="11.4286" height="8.14815" rx="4.07407" fill="url(#paint2_linear_952_1430)"/>
<path d="M10.4094 12.787L10.4495 12.9882V12.9902L10.4544 13.0126C10.4575 13.0286 10.4614 13.0525 10.4671 13.0829C10.4784 13.1437 10.4946 13.2322 10.5139 13.3447C10.5526 13.57 10.604 13.8918 10.6555 14.2773C10.7584 15.0472 10.8626 16.0777 10.8626 17.1113C10.8626 18.1449 10.7584 19.1754 10.6555 19.9453C10.604 20.3307 10.5526 20.6525 10.5139 20.8779L10.4671 21.1396L10.4544 21.2099L10.4495 21.2324V21.2343L10.4094 21.4355H7.55006L7.51003 21.2343V21.2324L7.50514 21.2099L7.49147 21.1396C7.48011 21.0789 7.46391 20.9903 7.4446 20.8779C7.40589 20.6525 7.35449 20.3307 7.30299 19.9453C7.20015 19.1754 7.09695 18.1449 7.09694 17.1113C7.09694 16.0777 7.20016 15.0472 7.30299 14.2773L7.4446 13.3447L7.49147 13.0829L7.50514 13.0126L7.51003 12.9902V12.9882L7.55006 12.787H10.4094Z" fill="url(#paint3_linear_952_1430)" stroke="#A2A2A2" stroke-width="0.5"/>
</g>
<defs>
<linearGradient id="paint2_linear_952_1430" x1="20.4082" y1="17.1111" x2="12.7051" y2="6.30683" gradientUnits="userSpaceOnUse">
<stop stop-color="#DBDBDB"/>
<stop offset="0.378929" stop-color="#FAFAFA"/>
<stop offset="1" stop-color="#DEDEDE"/>
</linearGradient>
<linearGradient id="paint3_linear_952_1430" x1="16.3266" y1="6.92561" x2="4.12477" y2="5.52856" gradientUnits="userSpaceOnUse">
<stop stop-color="#DBDBDB"/>
<stop offset="0.379945" stop-color="#FAFAFA"/>
<stop offset="1" stop-color="#DEDEDE"/>
</linearGradient>
<clipPath id="clip0_952_1430">
<rect width="70" height="44" fill="white"/>
</clipPath>
</defs>
</svg>
`.trim();
var TREXIS_ACCOUNTS_SVG = `
<svg xmlns="http://www.w3.org/2000/svg" width="26" height="25" viewBox="0 0 26 25" fill="none">
<path d="M19.65 6.6H16.8V4.8C16.8 3.80997 15.945 3 14.9 3H11.1C10.055 3 9.2 3.80997 9.2 4.8V6.6H6.35C4.73493 6.6 3.5 7.76994 3.5 9.3V18.3C3.5 19.8301 4.73493 21 6.35 21H19.65C21.2651 21 22.5 19.8301 22.5 18.3V9.3C22.5 7.76994 21.2651 6.6 19.65 6.6ZM11.1 4.8H14.9V6.6H11.1V4.8ZM6.35 8.4H19.65C20.22 8.4 20.6 8.75997 20.6 9.3V11.1H5.4V9.3C5.4 8.75997 5.77997 8.4 6.35 8.4ZM19.65 19.2H6.35C5.77997 19.2 5.4 18.84 5.4 18.3V12.9H7.3V13.8C7.3 14.34 7.67997 14.7 8.25 14.7C8.82003 14.7 9.2 14.34 9.2 13.8V12.9H16.8V13.8C16.8 14.34 17.18 14.7 17.75 14.7C18.32 14.7 18.7 14.34 18.7 13.8V12.9H20.6V18.3C20.6 18.84 20.22 19.2 19.65 19.2Z" fill="currentColor"/>
</svg>

`.trim();
var TREXIS_MOVE_MONEY_SVG = `
<svg xmlns="http://www.w3.org/2000/svg" width="23" height="25" viewBox="0 0 23 25" fill="currentColor">
<path d="M15.8374 1.28571L15.8374 1.28569C15.7963 1.24913 15.7801 1.22126 15.7743 1.20904C15.7687 1.19723 15.7696 1.19343 15.7696 1.19558C15.7696 1.19774 15.7687 1.19394 15.7743 1.18213C15.7801 1.16991 15.7963 1.14203 15.8374 1.10548C15.9953 0.964841 16.2291 0.964841 16.387 1.10548L21.7576 5.88791C21.7576 5.88795 21.7577 5.88799 21.7577 5.88803C21.7988 5.92461 21.815 5.95249 21.8208 5.96474C21.8264 5.97658 21.8255 5.98037 21.8255 5.97818C21.8255 5.97599 21.8264 5.97975 21.8208 5.99154C21.815 6.00374 21.7988 6.03162 21.7577 6.0682L16.387 10.8508C16.2291 10.9914 15.9953 10.9914 15.8374 10.8508C15.7963 10.8142 15.7801 10.7863 15.7743 10.7741C15.7687 10.7623 15.7696 10.7585 15.7696 10.7606C15.7696 10.7628 15.7687 10.759 15.7743 10.7472C15.7801 10.735 15.7963 10.7071 15.8374 10.6705L18.9254 7.92065L20.8871 6.17384H18.2604H1.34268C1.13469 6.17384 1.05165 6.11374 1.03425 6.09824C1.02465 6.08969 1.01916 6.08189 1.01454 6.0712C1.00965 6.05987 1 6.03158 1 5.9782C1 5.92482 1.00965 5.89653 1.01454 5.8852C1.01916 5.87451 1.02465 5.86671 1.03425 5.85816C1.05165 5.84266 1.13469 5.78256 1.34268 5.78256H18.2604H20.887L18.9255 4.03577L15.8374 1.28571Z" fill="currentColor" stroke="currentColor" stroke-width="1.8777"/>
<path d="M4.56512 16.8696H20.4829V16.8697H21.4829C21.6179 16.8697 21.6736 16.9125 21.7065 16.9498C21.7493 16.9983 21.8255 17.1274 21.8255 17.3914C21.8255 17.6555 21.7493 17.7845 21.7065 17.8331C21.6736 17.8703 21.6179 17.9131 21.4829 17.9131H4.56512H2.34925L3.81525 19.5747L6.90332 23.0748L6.90334 23.0748C7.10681 23.3054 7.10681 23.6513 6.90334 23.8819C6.80355 23.995 6.73166 24 6.71333 24C6.695 24 6.6231 23.995 6.52332 23.8819L1.15261 17.795C0.949131 17.5644 0.949131 17.2185 1.15261 16.9879L6.52332 10.9011C6.6231 10.788 6.695 10.783 6.71333 10.783C6.73166 10.783 6.80355 10.788 6.90334 10.9011C7.10681 11.1317 7.10681 11.4776 6.90334 11.7082L3.81527 15.208L2.34916 16.8696H4.56512Z" fill="currentColor" stroke="currentColor" stroke-width="1.3333"/>
</svg>
`.trim();
var TREXIS_CONTACT_SVG = `
<svg xmlns="http://www.w3.org/2000/svg" width="26" height="25" viewBox="0 0 26 25" fill="none">
<path d="M22.5 5.83333V16.5C22.5 16.8536 22.3541 17.1928 22.0945 17.4428C21.8348 17.6929 21.4826 17.8333 21.1154 17.8333H9.56252L6.78637 20.1758C6.78302 20.1793 6.77925 20.1824 6.77512 20.185C6.52649 20.3884 6.21087 20.5 5.88464 20.5C5.68151 20.4997 5.48093 20.4564 5.29704 20.3733C5.05785 20.2672 4.85548 20.0969 4.71414 19.8829C4.57279 19.6689 4.49846 19.4203 4.50002 19.1667V5.83333C4.50002 5.47971 4.6459 5.14057 4.90557 4.89052C5.16523 4.64048 5.51742 4.5 5.88464 4.5H21.1154C21.4826 4.5 21.8348 4.64048 22.0945 4.89052C22.3541 5.14057 22.5 5.47971 22.5 5.83333Z" fill="#0A2E3C"/>
</svg>

`.trim();
var TREXIS_STATUS_ERROR_SVG = `
<svg xmlns="http://www.w3.org/2000/svg" width="36" height="34" viewBox="0 0 36 34" fill="none">
  <g>
    <circle cx="12" cy="12" r="10" fill="white"/>
    <path d="M9.5 9.5L14.5 14.5M14.5 9.5L9.5 14.5" stroke="#D92D20" stroke-width="2" stroke-linecap="round"/>
  </g>
  <rect x="0" y="0" width="36" height="34" fill="transparent"/>
  <title>Status Error</title>
  <desc>White circle with red X for error status.</desc>
  <metadata>trexis</metadata>
</svg>
`.trim();
var trexisCssVars = {
  "--ds-brand-50": "#E7F3F7",
  "--ds-brand-100": "#D0E7EF",
  "--ds-brand-200": "#A2CFDF",
  "--ds-brand-300": "#74B7CF",
  "--ds-brand-400": "#459FBE",
  "--ds-brand-500": "#0A2E3C",
  "--ds-brand-600": "#082733",
  "--ds-brand-700": "#061F29",
  "--ds-brand-800": "#041820",
  "--ds-brand-900": "#031016",
  "--ds-brand-950": "#020A0E",
  "--ds-text-primary": "#111827",
  "--ds-text-secondary": "#6B7280",
  "--ds-text-inverse": "#FFFFFF",
  "--ds-bg-primary": "#F5F5F5",
  "--ds-bg-secondary": "#FFFFFF",
  "--ds-surface-0": "#FFFFFF",
  "--ds-surface-150": "#D9D9D9",
  "--ds-gray-50": "#F9FAFB",
  "--ds-gray-100": "#F3F4F6",
  "--ds-gray-200": "#E5E7EB",
  "--ds-gray-300": "#D1D5DB",
  "--ds-gray-400": "#9CA3AF",
  "--ds-gray-500": "#6B7280",
  "--ds-gray-600": "#4B5563",
  "--ds-gray-700": "#374151",
  "--ds-gray-800": "#1F2937",
  "--ds-gray-900": "#111827",
  "--ds-info-50": "#EFF6FF",
  "--ds-info-600": "#1C5CFD",
  "--ds-warning-50": "#FFF7ED",
  "--ds-warning-600": "#F18609",
  "--ds-error-50": "#FEF2F2",
  "--ds-error-600": "#D11F13",
  "--ds-success-50": "#ECFDF5",
  "--ds-success-600": "#0A853B",
  "--ds-cta-bg": "#0A2E3C",
  "--ds-cta-bg-hover": "#082733",
  "--ds-cta-text": "#FFFFFF",
  "--ds-cta-border": "#0A2E3C",
  "--ds-focus-ring-shadow": "0 0 0 2px rgba(10,46,60,0.2)",
  "--ds-card-bg": "#FFFFFF",
  "--ds-card-border": "#E5E7EB",
  "--ds-card-shadow": "0 1px 2px rgba(0,0,0,0.06)",
  "--ds-table-border": "#E5E7EB",
  "--ds-border-subtle": "#EFEFEF",
  "--ds-table-row-striped": "#FAFAFA",
  "--ds-table-row-hover": "#F3F4F6",
  "--ds-selection-bg": "#E6F2F6",
  "--ds-selection-text": "#0A2E3C",
  "--ds-accent-500": "#009FB7",
  "--ds-accent-600": "#007E93",
  // Typography tokens
  "--ds-font-family": 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
  "--ds-font-h1-size": "32px",
  "--ds-font-h1-weight": "700",
  "--ds-font-h2-size": "24px",
  "--ds-font-h2-weight": "700",
  "--ds-font-h3-size": "18px",
  "--ds-font-h3-weight": "400",
  "--ds-font-body-size": "16px",
  "--ds-font-body-weight": "400",
  "--ds-font-caption-size": "14px",
  "--ds-font-caption-weight": "400",
  "--ds-font-footnote-size": "12px",
  "--ds-font-footnote-weight": "400",
  // Shell/layout tokens
  "--ds-app-background": "#F5F5F5",
  "--ds-text-muted": "#8A8A8A",
  // Logo assets + sizes
  "--ds-logo-header": dataUrl(TREXIS_HEADER_SVG),
  "--ds-logo-header-w": "120px",
  "--ds-logo-header-h": "28px",
  // Optional dark variant (same for now)
  "--ds-logo-header-dark": dataUrl(TREXIS_HEADER_SVG),
  // Optional mark glyph for compact places
  "--ds-logo-mark": dataUrl(TREXIS_HEADER_SVG),
  "--ds-logo-mark-w": "24px",
  "--ds-logo-mark-h": "24px",
  // Sidebar navigation icons
  "--ds-icon-accounts": dataUrl(TREXIS_ACCOUNTS_SVG),
  "--ds-icon-move-money": dataUrl(TREXIS_MOVE_MONEY_SVG),
  "--ds-icon-contact": dataUrl(TREXIS_CONTACT_SVG),
  // Header action icons (PrimeIcons classes)
  "--ds-icon-mail": "pi pi-envelope",
  "--ds-icon-notifications": "pi pi-bell",
  "--ds-icon-profile": "pi pi-user",
  "--ds-icon-chevron-down": "pi pi-chevron-down",
  // Account card assets
  "--ds-card-visual-url": dataUrl(TREXIS_CARD_VISUAL_SVG),
  "--ds-signal-icon-url": "/assets/trexis/icons/blue-x-icon.svg",
  "--ds-info-icon-url": "/assets/trexis/icons/info-icon.svg",
  // Transaction merchant icon (generic fallback)
  "--ds-merchant-icon-url": "/assets/trexis/icons/transaction.svg",
  // Transaction type icon URLs (used by transaction card)
  "--ds-transaction-icon-ach-url": "/assets/trexis/icons/transaction-ach.svg",
  "--ds-transaction-icon-billpay-url": "/assets/trexis/icons/transaction-billpay.svg",
  "--ds-transaction-icon-check-url": "/assets/trexis/icons/transaction-check.svg",
  "--ds-transaction-icon-credit-url": "/assets/trexis/icons/transaction-credit.svg",
  "--ds-transaction-icon-debit-url": "/assets/trexis/icons/transaction-debit.svg",
  "--ds-transaction-icon-loan-url": "/assets/trexis/icons/transaction-loan.svg",
  "--ds-transaction-icon-default-url": "/assets/trexis/icons/transaction-default.svg",
  // Transaction check/on-hold icon
  "--ds-transaction-check-icon-url": "/assets/trexis/icons/transaction-check.svg",
  // Mobile deposits layered icons
  "--ds-mobile-deposits-subtract-url": "/assets/trexis/icons/mobile-deposits-subtract.svg",
  "--ds-mobile-deposits-vector-url": "/assets/trexis/icons/mobile-deposits-vector.svg",
  // UI-SDK search/filter row icons
  "--ds-ui-filter-icon-url": "/assets/trexis/icons/ui-filter.svg",
  "--ds-ui-export-icon-url": "/assets/trexis/icons/ui-export.svg",
  "--ds-ui-verified-icon-url": "/assets/trexis/icons/ui-security-verified-1.svg",
  "--ds-ui-shield-icon-url": "/assets/trexis/icons/ui-shield.svg",
  "--ds-ui-edit-pencil-url": "/assets/trexis/icons/ui-edit-pencil.svg",
  "--ds-ui-visibility-url": "/assets/trexis/icons/ui-visibility.svg",
  "--ds-ui-copy-url": "/assets/trexis/icons/ui-copy.svg",
  // Error details header icon
  "--ds-icon-status-error": "/assets/trexis/icons/status-error.svg",
  "--ds-icon-status-info": "/assets/trexis/icons/info.svg",
  "--ds-icon-status-success": "/assets/trexis/icons/success.svg",
  // Header profile avatar (theme-specific)
  "--ds-profile-avatar-url": "/assets/trexis/icons/profile-avatar.svg",
  "--ds-business-profile-avatar-url": "/assets/trexis/icons/business-profile-avatar.svg",
  "--ds-ui-chevron-right-url": "/assets/trexis/icons/ui-chevron-right.svg",
  //hero-sub-header
  // Tabbar theming (Trexis)
  "--ds-tab-active-underline": "#2AABBD",
  "--ds-tab-active-bg": "var(--ds-neutral-2, var(--ds-brand-50))",
  // PrimeNG Tabs token mapping (theme-wide)
  "--p-tabs-active-bar-background": "var(--ds-tab-active-underline)",
  "--p-tabs-tab-active-background": "var(--ds-tab-active-bg)",
  "--p-tabs-tablist-border-color": "var(--ds-gray-200)",
  "--p-tabs-tab-color": "var(--ds-text-primary)",
  "--p-tabs-tab-active-color": "var(--ds-text-primary)",
  "--p-tabs-active-bar-height": "4px",
  // Optional extras for tighter control
  "--p-tabs-tablist-background": "transparent",
  "--p-tabs-tab-background": "transparent",
  "--p-tabs-tab-hover-background": "var(--ds-gray-50)",
  "--p-tabs-tab-padding": ".875rem 1rem",
  "--p-tabs-tab-border-radius": "0",
  // PrimeNG Toast token mapping (theme-wide)
  "--p-toast-info-background": "var(--ds-info-600)",
  "--p-toast-info-border-color": "var(--ds-info-600)",
  "--p-toast-info-color": "var(--ds-text-inverse)",
  "--p-toast-success-background": "var(--ds-success-600)",
  "--p-toast-success-border-color": "var(--ds-success-600)",
  "--p-toast-success-color": "var(--ds-text-inverse)",
  "--p-toast-error-background": "var(--ds-error-600)",
  "--p-toast-error-border-color": "var(--ds-error-600)",
  "--p-toast-error-color": "var(--ds-text-inverse)",
  // Greeting component assets
  "--ds-greeting-chart-url": dataUrl(TREXIS_GREETING_CHART_SVG),
  "--ds-hero-move-money-url": "/assets/trexis/icons/move-money-bold.svg",
  // Card rail color
  "--ds-card-rail-color": "#082733",
  // PrimeNG ToggleSwitch tokens
  "--p-toggleswitch-checked-background": "var(--ds-tab-active-underline)",
  "--p-toggleswitch-background": "var(--ds-gray-300)",
  // Login shell assets
  "--ds-login-background-url": "/assets/trexis/icons/login-background.png",
  "--ds-fdic-logo-url": "/assets/trexis/icons/fdic.svg",
  // FDIC rendering tweaks (brand-specific)
  "--ds-fdic-logo-filter": "",
  "--ds-fdic-logo-w": "40px",
  "--ds-fdic-logo-h": "auto"
};
var trexisPreset = definePreset(lara_default, {
  semantic: {
    primary: {
      50: "var(--ds-brand-50)",
      100: "var(--ds-brand-100)",
      200: "var(--ds-brand-200)",
      300: "var(--ds-brand-300)",
      400: "var(--ds-brand-400)",
      500: "var(--ds-brand-500)",
      600: "var(--ds-brand-600)",
      700: "var(--ds-brand-700)",
      800: "var(--ds-brand-800)",
      900: "var(--ds-brand-900)",
      950: "var(--ds-brand-950)"
    },
    colorScheme: {
      light: {
        primary: {
          color: "var(--ds-brand-500)",
          contrastColor: "var(--ds-text-inverse)",
          hoverColor: "var(--ds-brand-600)",
          activeColor: "var(--ds-brand-700)"
        },
        highlight: {
          background: "var(--ds-brand-50)",
          focusBackground: "var(--ds-brand-100)",
          color: "var(--ds-brand-800)",
          focusColor: "var(--ds-brand-900)"
        },
        surface: {
          0: "var(--ds-surface-0)",
          50: "var(--ds-gray-50)",
          100: "var(--ds-gray-100)",
          200: "var(--ds-gray-200)",
          300: "var(--ds-gray-300)",
          400: "var(--ds-gray-400)",
          500: "var(--ds-gray-500)",
          600: "var(--ds-gray-600)",
          700: "var(--ds-gray-700)",
          800: "var(--ds-gray-800)",
          900: "var(--ds-gray-900)"
        },
        text: {
          color: "var(--ds-text-primary)",
          hoverColor: "var(--ds-text-primary)",
          mutedColor: "var(--ds-text-secondary)",
          hoverMutedColor: "var(--ds-text-primary)"
        }
      }
    }
  },
  components: {
    button: {
      root: { borderRadius: "{border.radius.xl}", fontFamily: "var(--ds-font-family)", fontSize: "0.875rem", fontWeight: "500", letterSpacing: "-0.01em", paddingX: "1.5rem", paddingY: "0.75rem", gap: "0.5rem" },
      background: "var(--ds-cta-bg)",
      hoverBackground: "var(--ds-cta-bg-hover)",
      activeBackground: "var(--ds-cta-bg-hover)",
      color: "var(--ds-cta-text)",
      borderColor: "var(--ds-cta-border)",
      hoverBorderColor: "var(--ds-cta-bg-hover)",
      outlined: { borderColor: "var(--ds-gray-500)" },
      css: {
        // Custom icon class used by move-money launcher button
        ".p-button .move-money-svg": {
          width: "1.125rem",
          height: "1.125rem",
          display: "inline-block",
          backgroundImage: "var(--ds-icon-move-money)",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          backgroundSize: "contain"
        }
      }
    },
    inputtext: {
      root: { background: "var(--ds-bg-secondary)", borderColor: "var(--ds-gray-200)", borderRadius: "{border.radius.lg}", color: "var(--ds-text-primary)", fontFamily: "var(--ds-font-family)", fontSize: "0.875rem", paddingX: "0.75rem", paddingY: "0.875rem" },
      hover: { borderColor: "var(--ds-gray-300)" },
      focus: { borderColor: "{primary.color}", boxShadow: "var(--ds-focus-ring-shadow)" },
      invalid: { borderColor: "var(--ds-error-600)" }
    },
    textarea: {
      root: {
        background: "var(--ds-bg-secondary)",
        disabledBackground: "var(--ds-gray-100)",
        filledBackground: "var(--ds-bg-secondary)",
        filledFocusBackground: "var(--ds-bg-secondary)",
        borderColor: "var(--ds-gray-200)",
        hoverBorderColor: "var(--ds-gray-300)",
        // focusBorderColor: '{primary.color}',
        invalidBorderColor: "var(--ds-error-600)",
        color: "var(--ds-text-primary)",
        disabledColor: "var(--ds-gray-500)",
        placeholderColor: "var(--ds-text-secondary)",
        invalidPlaceholderColor: "var(--ds-text-secondary)",
        shadow: "none",
        paddingX: "0.75rem",
        paddingY: "0.75rem",
        // borderRadius: '{border.radius.lg}',
        focusRing: {
          width: "0",
          style: "none",
          color: "transparent",
          offset: "0",
          shadow: "var(--ds-focus-ring-shadow)"
        }
        // transitionDuration: '{transition.duration}'
      },
      sm: {
        fontSize: ".875rem",
        paddingX: "0.5rem",
        paddingY: "0.5rem"
      },
      lg: {
        fontSize: "1rem",
        paddingX: "1rem",
        paddingY: "1rem"
      }
    },
    select: {
      root: { background: "var(--ds-bg-secondary)", borderColor: "var(--ds-gray-200)", borderRadius: "{border.radius.lg}", color: "var(--ds-text-primary)", fontFamily: "var(--ds-font-family)", fontSize: "0.875rem", paddingX: "0.75rem", paddingY: "0.625rem", borderWidth: "1px" },
      hover: { borderColor: "#7C7C7C", borderWidth: "2px" },
      focus: { borderColor: "{primary.color}", boxShadow: "var(--ds-focus-ring-shadow)" },
      invalid: { borderColor: "var(--ds-error-600)" }
    },
    card: {
      root: { background: "var(--ds-card-bg)", borderColor: "var(--ds-card-border)", borderRadius: "{border.radius.xl}", boxShadow: "var(--ds-card-shadow)", color: "var(--ds-text-primary)" },
      body: { padding: "1.5rem" },
      title: { fontSize: "1.125rem", fontWeight: "600", marginBottom: "0.5rem" },
      subtitle: { color: "var(--ds-text-secondary)", fontSize: "0.875rem", marginBottom: "1rem" }
    },
    dialog: {
      root: { borderRadius: "{border.radius.xl}", boxShadow: "0 20px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -5px rgba(0,0,0,0.04)" },
      header: { borderBottomColor: "var(--ds-gray-200)", padding: "1.5rem" },
      content: { padding: "1.5rem" },
      footer: { borderTopColor: "var(--ds-gray-200)", padding: "1.5rem" },
      // Custom selectors to support side-sheet variant (right drawer) with no padding
      css: {
        ".p-dialog.p-component.p-0.rounded-none .p-dialog-header": { padding: "0" },
        ".p-dialog.p-component.p-0.rounded-none .p-dialog-content": { padding: "0" }
      }
    },
    table: {
      root: { borderColor: "var(--ds-table-border)", borderRadius: "{border.radius.xl}" },
      header: { background: "transparent", borderColor: "var(--ds-table-border)" },
      headerCell: { color: "var(--ds-text-primary)", fontWeight: "500", fontSize: "0.875rem", padding: "12px 8px 16px 8px" },
      bodyRow: { borderColor: "var(--ds-border-subtle)" },
      bodyCell: { padding: "21px 10px", color: "var(--ds-text-secondary)", background: "transparent" },
      striped: { background: "var(--ds-table-row-striped)" },
      hover: { background: "var(--ds-table-row-hover)" },
      row: { selected: { background: "var(--ds-selection-bg)", color: "var(--ds-selection-text)" } }
    },
    toolbar: {
      root: {
        background: "{primary.600}",
        color: "{primary.contrast.color}",
        borderRadius: "0",
        padding: ".5rem 1rem",
        borderColor: "transparent"
      }
    },
    message: {
      root: {
        borderRadius: "0",
        padding: ".75rem 1rem",
        width: "100%",
        minHeight: "3rem"
      },
      text: {
        fontSize: "0.875rem",
        lineHeight: "1.25rem",
        color: "var(--ds-text-primary, #111827)"
      },
      icon: {
        size: "1rem",
        color: "var(--ds-accent-600, #007E93)"
      },
      info: {
        background: "color-mix(in srgb, var(--ds-accent-500, #009FB7) 14%, transparent)",
        borderColor: "var(--ds-accent-500, #009FB7)",
        color: "var(--ds-text-primary, #111827)"
      },
      close: {
        insetInlineEnd: ".75rem",
        insetBlockStart: ".75rem",
        width: "1rem",
        height: "1rem",
        color: "var(--ds-accent-600, #007E93)",
        opacity: ".9",
        hover: {
          opacity: "1"
        }
      }
    },
    toast: {
      // Width and base styling can be controlled here if needed
      root: {
        borderRadius: "{border.radius.lg}"
      },
      info: {
        background: "var(--ds-info-600)",
        borderColor: "var(--ds-info-600)",
        color: "var(--ds-text-inverse)",
        detailColor: "var(--ds-text-inverse)",
        closeButton: {
          hoverBackground: "color-mix(in srgb, var(--ds-info-600) 24%, transparent)",
          focusRing: {
            color: "var(--ds-text-inverse)",
            shadow: "0 0 0 2px color-mix(in srgb, var(--ds-info-600) 40%, transparent)"
          }
        }
      },
      success: {
        background: "#0A853B",
        borderColor: "var(--ds-success-600)",
        color: "white",
        detailColor: "var(--ds-text-inverse)",
        closeButton: {
          hoverBackground: "color-mix(in srgb, var(--ds-success-600) 24%, transparent)",
          focusRing: {
            color: "var(--ds-text-inverse)",
            shadow: "0 0 0 2px color-mix(in srgb, var(--ds-success-600) 40%, transparent)"
          }
        }
      },
      error: {
        background: "color-mix(in srgb, var(--ds-error-600) 14%, transparent)",
        borderColor: "var(--ds-error-600)",
        color: "var(--ds-text-inverse)",
        detailColor: "var(--ds-text-inverse)",
        closeButton: {
          hoverBackground: "color-mix(in srgb, var(--ds-error-600) 24%, transparent)",
          focusRing: {
            color: "var(--ds-text-inverse)",
            shadow: "0 0 0 2px color-mix(in srgb, var(--ds-error-600) 40%, transparent)"
          }
        }
      }
    },
    tabs: {
      tablist: {
        borderColor: "var(--ds-gray-200)",
        background: "transparent",
        display: "flex",
        width: "100%"
      },
      tab: {
        background: "transparent",
        hover: { background: "var(--ds-gray-50)" },
        padding: ".875rem 1rem",
        borderRadius: "0",
        color: "var(--ds-text-primary)",
        active: {
          background: "var(--ds-tab-active-bg)",
          color: "var(--ds-text-primary)"
        },
        flex: "1 1 0",
        width: "100%",
        display: "flex"
      },
      activeBar: {
        height: "4px",
        background: "var(--ds-tab-active-underline)"
      },
      css: {
        ".p-tablist-active-bar": { "z-index": "0" }
      }
    },
    toggleswitch: {
      background: "var(--ds-gray-300)",
      checked: { background: "var(--ds-tab-active-underline)" }
    },
    stepper: {
      separator: {
        margin: "0 0 0 0",
        size: "2px"
      },
      step: {
        padding: "0rem",
        gap: "0rem"
      },
      stepHeader: {
        padding: "0",
        gap: "0.5rem",
        container: {
          display: "flex",
          // Crucial: You need to enable flexbox for flex-direction to work
          flexDirection: "column"
        }
      },
      css: {
        ".p-step-header": { "flex-direction": "column" },
        // Horizontal stepper styling scoped to our organism wrapper
        "txb-horizontal-stepper-w .p-step-number": {
          width: "40px",
          height: "40px",
          borderRadius: "9999px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          border: "none",
          background: "var(--ds-gray-300)",
          color: "var(--ds-brand-600)",
          fontWeight: "600",
          fontSize: "14px"
        },
        "txb-horizontal-stepper-w .p-step-active .p-step-number": {
          background: "var(--ds-accent-500)",
          color: "var(--ds-text-inverse)"
        },
        'txb-horizontal-stepper-w .p-step[data-p-completed="true"] .p-step-number': {
          background: "var(--ds-accent-500)",
          color: "var(--ds-text-inverse)"
        },
        "txb-horizontal-stepper-w .p-stepper-separator": {
          backgroundColor: "var(--ds-gray-300)",
          height: "2px",
          opacity: "1"
        },
        "txb-horizontal-stepper-w .p-step-separator": {
          backgroundColor: "var(--ds-gray-300)",
          height: "2px",
          opacity: "1"
        }
      }
    },
    datepicker: {
      // Make inline calendar blend with panel/backgrounds and tighten typography
      panel: {
        background: "transparent",
        borderColor: "transparent",
        color: "var(--ds-text-primary)",
        shadow: "none",
        padding: "0"
      },
      header: {
        background: "transparent",
        borderColor: "transparent",
        color: "var(--ds-text-primary)",
        padding: ".25rem .5rem",
        fontWeight: "500",
        gap: ".25rem"
      },
      title: {
        gap: ".25rem",
        fontWeight: "500"
      },
      weekDay: {
        padding: ".5rem .25rem",
        fontWeight: "500",
        color: "var(--ds-text-secondary)"
      },
      date: {
        // Approx 44px circle based on spec image (44px ≈ 2.75rem)
        width: "2.75rem",
        height: "2.75rem",
        // borderRadius: '{border.radius.full}',
        padding: "0",
        hoverBackground: "var(--ds-gray-100)",
        selectedBackground: "var(--ds-accent-500)",
        selectedColor: "var(--ds-text-inverse)"
      },
      dayView: {
        margin: ".5rem 0 0 0"
      },
      group: {
        gap: ".5rem"
      },
      css: {
        // Global font-size tweak for the calendar widget
        ".p-datepicker": { fontSize: "0.875rem" }
        // Ensure circular shape for default, selected, and today states
        // '.p-datepicker .p-datepicker-day': { borderRadius: '9999px' },
        // '.p-datepicker .p-datepicker-day.p-highlight': { borderRadius: '9999px' },
        // '.p-datepicker .p-datepicker-today': { borderRadius: '9999px' }
      }
    }
  }
});
var trexisFontFaces = [
  {
    family: "Montserrat",
    weight: "100 900",
    style: "normal",
    display: "swap",
    src: [{ url: "/assets/trexis/fonts/Montserrat-VariableFont_wght.ttf", format: "woff2-variations" }],
    preload: true,
    crossOrigin: "anonymous"
  },
  {
    family: "Montserrat",
    weight: "100 900",
    style: "italic",
    display: "swap",
    src: [{ url: "/assets/trexis/fonts/Montserrat-Italic-VariableFont_wght.ttf", format: "woff2-variations" }],
    preload: false,
    crossOrigin: "anonymous"
  }
];
var trexisTheme = {
  preset: trexisPreset,
  cssVars: trexisCssVars,
  fontFaces: trexisFontFaces,
  options: {
    darkModeSelector: ".app-dark",
    cssLayer: { name: "primeng", order: "tailwind-base, primeng, tailwind-utilities" }
  },
  ripple: true,
  inputStyle: "outlined"
};
export {
  trexisCssVars,
  trexisFontFaces,
  trexisPreset,
  trexisTheme
};
//# sourceMappingURL=_trexis_ui_theme_trexis.js.map
