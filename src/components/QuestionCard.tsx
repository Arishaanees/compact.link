interface Props {
  title: string;
  description: string;
  updated: string;
}

const QuestionCard = ({
  title,
  description,
  updated,
}: Props) => {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition p-6 h-[220px]">

      <h3 className="text-sky-500 font-semibold text-lg">
        {title}
      </h3>

      <p className="text-gray-700 leading-7 mt-4 line-clamp-3">
        {description}
      </p>

      <p className="text-gray-400 text-sm mt-6">
        {updated}
      </p>

    </div>
  );
};

export default QuestionCard;