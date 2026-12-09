export const THEME_STORAGE_KEY = "theme";

// Runs in <head> before first paint so the saved or system theme is applied
// without a flash. ThemeToggle keeps data-theme in sync after that.
export const themeScript = `(function(){var t;try{t=localStorage.getItem("${THEME_STORAGE_KEY}")}catch(e){}if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t})()`;
