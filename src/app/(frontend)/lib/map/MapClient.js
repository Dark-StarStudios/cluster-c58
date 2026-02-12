"use client";

import { useEffect, useRef } from "react";
import { initMap } from "./initMap";
import { useTranslations } from "next-intl";
import Image from "next/image";

export default function MapClient({ initialMap }) {
  const viewportRef = useRef(null);
  const mapRef = useRef(null);
  const galaxyContainerRef = useRef(null);
  const t = useTranslations("Map");


  useEffect(() => {
    if (!viewportRef.current || !mapRef.current || !galaxyContainerRef.current) return;

    const data = initialMap.dataMap ?? null;
    const jsonUrl = initialMap.dataMap ?? null;

    

    console.log("Инициализация карты с данными или из", jsonUrl);
    console.log("Данные:", data);

    // сonsole.log("Инициализация карты с данными или из", jsonUrl, data);
    
    

    const cleanup = initMap({
      viewportEl: viewportRef.current,
      mapEl: mapRef.current,
      galaxyContainerEl: galaxyContainerRef.current,
      initialData: data,
      jsonUrl,
      develop: true,
      t
    });

    return cleanup;
  }, [initialMap]);
  console.log(initialMap);
  const countrylist = initialMap.dataCountries ?? [];
  return (
    <main ref={viewportRef} id="viewport">
      <div className="hidden h-[80vh] lg:flex flex-wrap flex-col" draggable="false">
        {countrylist?.map((country) =>(
          <div key={country.name} className="flex items-center mb-4 z-10 gap-2 ml-2 select-none">
            {country.flagNumber ? (<Image draggable="false" className="opacity-50 rounded-md object-cover w-[40px] h-[40px]" src={`/api/media/file/flag${country.flagNumber}.webp`} alt={country.name + " flag"} width={50} height={50} />):null}
            <div className="w-[20px] h-[20px] rounded-md" style={{ backgroundColor: country?.colorMap }}></div>
            <p className="opacity-50"> - {t(`${country.name}`)}</p>
          </div>
              
          ))}
      </div>
      <div  ref={mapRef} id="map">
        <div ref={galaxyContainerRef} id="galaxy-container" />
      </div>
    </main>
  );
}
