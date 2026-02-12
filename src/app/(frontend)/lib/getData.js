"use server";
import { promises as fs } from "fs";
import path from "path";

export async function getDataById( data ,id, locale) {
  // const filePath = path.join(process.cwd(), "src", "json", data, id, `${locale}.json`);
  // const url = process.env.URL + `/${data}` + `/${id}` + `?locale=${locale}`;
  const base = process.env.URL; // например: http://localhost:3002/api
  const url =
    `${base}/api/${encodeURIComponent(data)}` +
    `?where[slug][equals]=${encodeURIComponent(id)}` +
    `&locale=${encodeURIComponent(locale)}` +
    `&limit=1`;
  console.log(url);

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }
    const result = await response.json();
    return result.docs[0];
  } catch (e) {
    return null;
  }
}
