import { notFound } from "next/navigation";
import { getDataById } from "../../../lib/getData.js";
import MapClient from "../../../lib/map/MapClient.js";
import { getTranslations } from 'next-intl/server';

export default async function MapPage({ params }) {
  const { locale, mapId } = await params;
  const t = await getTranslations({ locale, namespace: "Country_Alliance_detail" });
  const map = await getDataById("maps", mapId, locale);
  console.log(map);
  if (!map) notFound();
  return <MapClient initialMap={map.map} />;
}
