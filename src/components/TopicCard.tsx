interface Props {
  title: string;
  description: string;
  articles: number;
}

const TopicCard = ({ title, description, articles }: Props) => {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition p-10 text-center h-[200px] flex flex-col justify-center">

      <h3 className="text-4xl font-semibold text-sky-500">
        {title}
      </h3>

      <p className="mt-5 text-gray-600 leading-7">
        {description}
      </p>

      <span className="mt-6 text-sm text-gray-400">
        {articles} articles
      </span>

    </div>
  );
};

export default TopicCard;