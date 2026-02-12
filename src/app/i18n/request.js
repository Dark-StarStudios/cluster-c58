import { getRequestConfig } from "next-intl/server";

const SUPPORTED = ["ru", "en"];
const DEFAULT = "en";

export default getRequestConfig(async ({ locale }) => {
  const safeLocale = SUPPORTED.includes(locale) ? locale : DEFAULT;

  return {
    locale: safeLocale,
    messages: (await import(`../language/${safeLocale}.json`)).default
  };
});
