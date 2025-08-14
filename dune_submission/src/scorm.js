export const SCORM = {
  init: () => {
    if (window.pipwerks?.SCORM) {
      const result = window.pipwerks.SCORM.init();
      console.log("pipwerks.SCORM.init() returned:", result);
      return result;
    }
    console.warn("pipwerks.SCORM not found!");
    return false;
  },

  set: (key, value) => {
    if (window.pipwerks?.SCORM) return window.pipwerks.SCORM.set(key, value);
    console.warn("SCORM.set called but pipwerks.SCORM not found!");
  },

  get: (key) => {
    if (window.pipwerks?.SCORM) return window.pipwerks.SCORM.get(key);
    console.warn("SCORM.get called but pipwerks.SCORM not found!");
  },

  save: () => {
    if (window.pipwerks?.SCORM) return window.pipwerks.SCORM.save();
    console.warn("SCORM.save called but pipwerks.SCORM not found!");
  },

  quit: () => {
    if (window.pipwerks?.SCORM) return window.pipwerks.SCORM.quit();
    console.warn("SCORM.quit called but pipwerks.SCORM not found!");
  },

  API: window.pipwerks?.SCORM.API // optional reference
};

export function initSCORM() {
  const result = SCORM.init();

  if (result) {
    console.log("SCORM initialized successfully!");
    return { success: true };
  } else {
    console.warn("SCORM initialization failed!");
    return { success: false };
  }
}
