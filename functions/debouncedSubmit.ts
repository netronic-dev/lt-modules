import axios from "axios";
import debounce from "lodash.debounce";

export const debouncedSubmit = debounce(
  async (type: string, siteName: string) => {
    try {
      await axios.post("https://back.netronic.net/forms/trackSubmit", {
        type: type,
        siteName: siteName,
      });
    } catch (error) {
      console.error("Error tracking submit:", error);
    }
  },
  300,
);
