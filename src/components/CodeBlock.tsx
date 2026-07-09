import { useState } from "react";
import { FiCopy, FiCheck } from "react-icons/fi";

interface Props {
  code: string;
}

export default function CodeBlock({ code }: Props) {
  const [copied, setCopied] = useState(false);

  const copyCode = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  return (
    <div className="relative rounded-xl bg-[#111827] text-white overflow-hidden">
      <button
        onClick={copyCode}
        className="absolute top-4 right-4 flex items-center gap-2 rounded-md bg-gray-700 px-3 py-2 text-sm hover:bg-gray-600"
      >
        {copied ? <FiCheck /> : <FiCopy />}
        {copied ? "Copied" : "Copy"}
      </button>

      <pre className="overflow-x-auto p-6 text-sm leading-7">
        <code>{code}</code>
      </pre>
    </div>
  );
}