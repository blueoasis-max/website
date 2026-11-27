export const MOTION_STORAGE_KEY = "bo:motion";

/** Runs in <head> before first paint so a saved "pause" applies immediately. */
export const motionPreferenceScript = `(function(){try{if(localStorage.getItem("${MOTION_STORAGE_KEY}")==="paused")document.documentElement.dataset.motion="paused"}catch(e){}})();`;
