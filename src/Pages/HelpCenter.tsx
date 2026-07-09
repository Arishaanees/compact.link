import Navbar from "../components/Navbar";
import HelpHero from "../components/HelpHero";
import TopicCard from "../components/TopicCard";
import QuestionCard from "../components/QuestionCard";
import Footer from "../components/Footer";

import { topics } from "../data/topics";
import { questions } from "../data/questions";

const HelpCenter = () => {
  return (
    <div className="min-h-screen bg-[#F7F8FB]">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-8">
        <HelpHero />

        {/* Browse Topics */}
        <section className="mt-20">
          <h2 className="text-5xl font-bold text-[#102B6C] mb-10">
            Browse Topics
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {topics.map((topic) => (
              <TopicCard
                key={topic.id}
                title={topic.title}
                description={topic.description}
                articles={topic.articles}
              />
            ))}
          </div>
        </section>

        {/* Common Questions */}
        <section className="mt-20">
          <h2 className="text-5xl font-bold text-[#102B6C] mb-10">
            Common Questions
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {questions.map((question) => (
              <QuestionCard
                key={question.id}
                title={question.title}
                description={question.description}
                updated={question.updated}
              />
            ))}
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
};

export default HelpCenter;