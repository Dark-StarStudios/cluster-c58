"use client";

import { useTranslations } from "next-intl";
import { useParams, usePathname, useRouter } from "next/navigation";
import SelectMenuBtn from "./selectMenuBtn";
import { useState } from "react";

export default function Header({ countries, alliances, maps }) {
  const t = useTranslations("Header");

  const { locale } = useParams();
  const pathname = usePathname();
  const router = useRouter();

  const restPath = pathname.replace(/^\/(ru|en)(?=\/|$)/, "");

  const changeLocale = (nextLocale) => {
    router.push(`/${nextLocale}${restPath || ""}`);
  };

  const [selectMap ,setSelectMap] = useState("Map");

  const mapPush = (mapId) => {
    if (mapId === "Map") return;
    router.push(`/${locale}/map/${mapId}`);
    setSelectedCountry("countries");
    setSelectedAlliance("alliances");
  }

  
  const [selectedAlliance, setSelectedAlliance] = useState("alliances");

  const alliancePush = (allianceId) => {
    if (allianceId === "alliances") return;

    router.push(`/${locale}/alliance/${allianceId}`);
    setSelectMap("Map");
    setSelectedCountry("countries");
  };

  const [selectedCountry, setSelectedCountry] = useState("countries");

  const countryPush = (countryId) => {
    if(countryId === "countries") return;
    
      router.push(`/${locale}/country/${countryId}`);
      
      setSelectMap("Map");
      setSelectedAlliance("alliances");
    
  };

  const countryOptions =
  countries?.map((country) => ({
    value: country.slug,
    label: country.name,
  })) ?? [];

  const allianceOptions =
  alliances?.map((alliance) => ({
    value: alliance.slug,
    label: alliance.name,
  })) ?? [];

  const mapOptions =
  maps?.map((map) => ({
    value: map.slug,
    label: map.name,
  })) ?? [];


  return (
    <header className="pl-3 flex flex-wrap justify-between items-center">
      <div className="flex items-center">
        <h2 className="mr-5 text-[50px]">Cluster C58</h2>

        <SelectMenuBtn
          className=" mr-3 w-[75px]"
          value={locale}
          options={[
            { value: "en", label: "EN" },
            { value: "ru", label: "RU" },
          ]}
          onSelect={changeLocale}
        />

      </div>

      <div className="mr-3">
        <SelectMenuBtn value={selectedCountry} className="mr-5 w-[100%] lg:w-[260px]" options={[
          { value: "countries", label: t("Countries") },
            ...countryOptions
          ]} onSelect = {countryPush} />
        <SelectMenuBtn value={selectedAlliance} className="mr-5 w-[100%] lg:w-[260px] mt-2 lg:mt-0" options={[
          { value: "alliances", label: t("Alliances") },
          ...allianceOptions
          ]} onSelect = {alliancePush} />
        <SelectMenuBtn
          value={selectMap}
          className=" w-[100%] lg:w-[260px] mt-2 lg:mt-0"
          options={[
            { value: "Map", label: t("Map") },
            ...mapOptions
          ]}
        onSelect = {mapPush} />
      </div>
    </header>
  );
}
