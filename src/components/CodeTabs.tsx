import { useState } from "react";
import { FiCopy, FiCheck } from "react-icons/fi";


interface Props {
  curl: string;
  php: string;
  node: string;
  python: string;
  csharp: string;
}


const languages = [
  "cURL",
  "PHP",
  "Node.js",
  "Python",
  "C#",
];


export default function CodeTabs({
  curl,
  php,
  node,
  python,
  csharp,
}: Props) {


  const [active, setActive] = useState("cURL");
  const [copied, setCopied] = useState(false);



  const codes = {

    "cURL": curl,

    "PHP": php,

    "Node.js": node,

    "Python": python,

    "C#": csharp,

  };



  const copyCode = async () => {

    await navigator.clipboard.writeText(
      codes[active as keyof typeof codes]
    );


    setCopied(true);


    setTimeout(() => {
      setCopied(false);
    }, 2000);

  };




  return (

    <div className="rounded-xl overflow-hidden bg-[#111827]">


      {/* Tabs */}

      <div className="flex gap-2 overflow-x-auto bg-[#1F2937] p-3">


        {languages.map((lang)=>(

          <button

            key={lang}

            onClick={() => setActive(lang)}

            className={`
              px-4
              py-2
              rounded-md
              text-sm
              whitespace-nowrap

              ${
                active === lang
                ?
                "bg-sky-500 text-white"
                :
                "text-gray-300 hover:bg-gray-700"
              }

            `}

          >

            {lang}

          </button>

        ))}


      </div>





      {/* Code Area */}

      <div className="relative">


        <button

          onClick={copyCode}

          className="
          absolute
          right-4
          top-4
          flex
          items-center
          gap-2
          rounded-md
          bg-gray-700
          px-3
          py-2
          text-sm
          text-white
          hover:bg-gray-600
          "

        >

          {
            copied
            ?
            <FiCheck />
            :
            <FiCopy />
          }


          {
            copied
            ?
            "Copied"
            :
            "Copy"
          }


        </button>





        <pre className="overflow-x-auto p-6 pt-16 text-sm leading-7 text-gray-200">

          <code>

            {codes[active as keyof typeof codes]}

          </code>


        </pre>



      </div>


    </div>

  );

}