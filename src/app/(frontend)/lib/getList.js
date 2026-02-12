"use server";
export async function getListByData( data, locale ) {
  const base = process.env.URL;
  const url =
    `${base}/api/${encodeURIComponent(data)}` +
    `?locale=${encodeURIComponent(locale)}`+
    `&limit=100`;

    console.warn(url);
    try {
        const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) throw new Error(`Status ${res.status}`);
    const json = await res.json();
    return json.docs.map((doc) => ({
            slug: doc.slug,
            name: doc.name,
        }));
    }
    catch(e){
        console.warn(e);
    }
  

  

  
}
