
import Markdown from "react-markdown";
import remarkGfm from 'remark-gfm';
import { getDataById } from "../../../lib/getData.js";
import { notFound } from "next/navigation";
import Image from 'next/image';
import { getTranslations } from 'next-intl/server';


export default async function Alliance({ params }) {
    
    const { locale, allianceId } = await params;
    const alliance = await getDataById("alliances", allianceId, locale);
    const t = await getTranslations({ locale, namespace: "Country_Alliance_detail" });
    if (!alliance) notFound();

    const markdownComponents = {
      h2: ({ children }) => (
        <h2 className="text-white text-lg font-semibold mb-2">
          {children}
        </h2>
      ),
      hr: () => <hr className="border-gray-700 my-3" />,
      li: ({ children }) => (
        <li className="text-gray-400 mb-1 leading-relaxed">
          {children}
        </li>
      ),
      strong: ({ children }) => (
        <span className="text-blue-400 font-medium">
          {children}
        </span>
      )
    };

  return (
    <main className="m-auto mt-15 mb-5 w-[80%]">
    <div className="flex justify-start items-center flex-wrap-reverse lg:flex-nowrap">
      <Image className=" rounded-md w-full lg:w-[400px]" src={`${alliance.flag.url}`} alt={alliance?.name + " flag"} width={200} height={200} />
      <p className=" ml-5 text-2xl mb-5 lg:mb-0 lg:text-lg"><i>{alliance?.quote}</i></p>
    </div>
    <h1 className="text-2xl mt-2 mb-5">{alliance?.name || "alliance not found"}</h1>
    <div className="flex flex-wrap lg:flex-nowrap">
      <div className="w-[100%] lg:w-[50%]">
        <div className=" bg-gray-700 p-5 rounded-lg">
          <Markdown
          components={{
            h2: (props) => <h2 className="mt-6 mb-2 text-xl font-semibold" {...props} />,
            h3: (props) => <h3 className="mt-5 mb-2 text-lg font-semibold" {...props} />,
            p: (props) => <p className="my-3 leading-relaxed text-gray-200" {...props} />,
            ul: (props) => <ul className="my-3 list-disc pl-6" {...props} />,
            ol: (props) => <ol className="my-3 list-decimal pl-6" {...props} />,
            li: (props) => <li className="my-1" {...props} />,
            hr: () => <hr className="my-4 border-gray-700" />,
            strong: (props) => <strong className="text-blue-300 font-semibold" {...props} />,
            em: (props) => <em className="text-gray-100" {...props} />,
          }}
        remarkPlugins={[remarkGfm]}>
          {alliance?.description}
        </Markdown>
        </div>
        <div className=" bg-gray-800 p-5 rounded-lg mt-5">
          <Markdown 
          components={{
            h2: (props) => <h2 className="mt-6 mb-2 text-xl font-semibold" {...props} />,
            h3: (props) => <h3 className="mt-5 mb-2 text-lg font-semibold" {...props} />,
            p: (props) => <p className="my-3 leading-relaxed text-gray-200" {...props} />,
            ul: (props) => <ul className="my-3 list-disc pl-6" {...props} />,
            ol: (props) => <ol className="my-3 list-decimal pl-6" {...props} />,
            li: (props) => <li className="my-1" {...props} />,
            hr: () => <hr className="my-4 border-gray-700" />,
            strong: (props) => <strong className="text-blue-300 font-semibold" {...props} />,
            em: (props) => <em className="text-gray-100" {...props} />,
          }}
          remarkPlugins={[remarkGfm]}>
            {alliance?.story}
            </Markdown>
        </div>
      </div>
      <div className="w-[100%] lg:w-[50%] lg:ml-5 mt-5 lg:mt-0">
        <div className="border-gray-700 border p-5 rounded-lg">
          {alliance?.colorMap ? (
            <div className="flex items-center mb-5">
            <div className="w-[50px] h-[50px] rounded-md" style={{ backgroundColor: alliance?.colorMap }}></div>
            <p className="ml-5">{t("ColorMap")}</p>
          </div>
          ) : null}
          <Markdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
            {alliance?.info}
          </Markdown>
        </div>
          <div className="grid  gap-5 mt-5 lg:grid-cols-2 md:grid-cols-1">
            {alliance?.countries?.map((country) => (
              <div key={country.name} className="border-gray-700 border p-5 rounded-lg ">
                <div className=" rounded-lg w-full h-auto aspect-square overflow-hidden">
                  <Image className=" rounded-md w-full object-cover" src={`${country.flag.url}`} alt={country.name + " flag"} width={200} height={200} />
                </div>
                <h2 className="mt-2 text-mg">{country.name}</h2>
              </div>
            ))}
            {alliance?.leaderList?.map((leader) => (
              <div key={leader.name} className="border-gray-700 border p-5 rounded-lg ">
                <div className=" rounded-lg w-full h-auto aspect-square overflow-hidden">
                  <Image className=" rounded-md w-full object-cover" src={`${leader.foto.url}`} alt={leader.name + " flag"} width={200} height={200} />
                </div>
                <h2 className="mt-2 text-mg">{leader.name}</h2>
              </div>
            ))}
          </div>
      </div>
    </div>
      
    </main>
  );
}
