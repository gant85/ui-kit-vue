import type { App } from "vue";
import AhiBtn from "./components/AhiBtn.vue";

export { AhiBtn };

export default {
  install: (app: App) => {
    app.component("AhiBtn", AhiBtn);
  },
};
