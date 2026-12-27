const paths = {
  factory: '<path d="M3 21V10l6 4v-4l6 4V4h6v17z"/><path d="M7 17h2M12 17h2M17 17h1"/>',
  cart: '<path d="M3 4h3l2.4 11h10L21 7H7"/><circle cx="10" cy="19.5" r="1.5"/><circle cx="17" cy="19.5" r="1.5"/>',
  boxes: '<path d="M8 3h8v8H8zM3 13h8v8H3zM13 13h8v8h-8z"/><path d="M12 3v3M7 13v3M17 13v3"/>',
  store: '<path d="M4 10v11h16V10M3 10l2-6h14l2 6zM10 21v-6h4v6"/>',
  warehouse: '<path d="M3 21V9l9-5 9 5v12"/><path d="M7 21v-9h10v9M7 15h10M7 18h10"/>',
  tools: '<path d="M4 7h16v13H4zM9 7V4h6v3M4 13h16M12 11v4"/>',
  truck: '<path d="M2 6h12v11H2zM14 10h4l4 4v3h-8z"/><circle cx="7" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>',
  contract: '<path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4M9 12h7M9 16h5"/>',
  transfer: '<path d="M3 8h15M14 4l4 4-4 4M21 16H6M10 12l-4 4 4 4"/>',
  calendar: '<path d="M4 6h16v15H4zM4 10h16M8 3v4M16 3v4M8 14h3M8 17h6"/>',
  support: '<path d="M12 4v5M12 15v5M4 12h5M15 12h5"/><circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="9"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
};
export const icon = (name, cls = 'icon') =>
  `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${paths[name]}</svg>`;

/** Schematic truck outline. The 10-tonne body is drawn longer; neither is to scale. */
export const truckOutline = (size) => {
  const body = size === 10 ? 92 : 58;
  const w = body + 34;
  return `<svg class="outline outline-${size}" viewBox="0 0 ${w} 46" width="${w}" height="46" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path class="body" d="M28 3h${body}v32H28z"/><path d="M2 36V22l5-10h17v24z"/><path d="M8 16h9v7H5z"/><path d="M24 36h${body + 4}"/><circle class="wheel" cx="14" cy="38" r="6"/><circle class="wheel" cx="${body + 10}" cy="38" r="6"/></svg>`;
};
