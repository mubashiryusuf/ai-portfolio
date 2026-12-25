export const OPEN_PALETTE_EVENT = "open-command-palette";

export const openPalette = () => window.dispatchEvent(new Event(OPEN_PALETTE_EVENT));
