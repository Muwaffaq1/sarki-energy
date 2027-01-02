/** Dark is the default for everyone, whatever their device prefers. Only a visitor who picks light gets light. */
export type Theme = "dark" | "light";
export const THEME_KEY = "sarki-theme";
export const themeColor: Record<Theme, string> = { dark: "#000000", light: "#ffffff" };

/** Runs in <head> before anything is drawn, so a visitor who chose light never sees a dark flash. It also adds the
 *  browser bar colour itself: a tag managed by Next would go back to dark on every page change. */
export const themeScript = `(function(d){var t="dark";try{if(localStorage.getItem("${THEME_KEY}")==="light")t="light"}catch(e){}d.documentElement.dataset.theme=t;var m=d.createElement("meta");m.name="theme-color";m.content=t==="light"?"${themeColor.light}":"${themeColor.dark}";d.head.appendChild(m)})(document)`;
