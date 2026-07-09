import { FaQrcode } from "react-icons/fa";

const QRPreview = () => {
  return (
    <div className="bg-white rounded-2xl shadow-2xl p-6 w-[360px]">

      <div className="flex items-center gap-2 border rounded-lg px-3 py-2">

        <FaQrcode className="text-sky-500" />

        <span className="text-sm text-gray-500">
          https://compact.link/pricing
        </span>

      </div>

      <div className="mt-8 flex justify-center">

        <div className="w-52 h-52 bg-gray-100 rounded-xl flex items-center justify-center">

          <FaQrcode className="text-[130px]" />

        </div>

      </div>

    </div>
  );
};

export default QRPreview;