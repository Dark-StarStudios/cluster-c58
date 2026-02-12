import { NextIntlClientProvider } from "next-intl";
import { notFound } from "next/navigation";
import Header from "../components/header";
import Footer from "../components/footer";
import { getListByData } from "../lib/getList.js"

export default async function LocaleLayout({ children, params }) {
  const { locale } = await params;
  let messages;
  try {
    messages = (await import(`../../language/${locale}.json`)).default;
  } catch (e) {
    notFound();
  }

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <Header countries={await getListByData("countries",locale)} alliances={await getListByData("alliances",locale)} maps={await getListByData("maps",locale)} />
      {children}
      <Footer  />
    </NextIntlClientProvider>
  );
}
