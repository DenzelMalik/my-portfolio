export default function Skills() {
  return (
    <section className="py-16 bg-gray-900 text-white rounded-2xl px-8 sm:px-12 my-12">
      <h2 className="text-3xl font-bold mb-6">Which mistake costs more?</h2>
      <p className="text-lg text-gray-300 mb-6 leading-relaxed">
        In Bangunin, a late alarm means a missed stop, so I tuned the alarm to be early. In my stroke risk and breast cancer classifiers, a false negative means a missed diagnosis, so I prioritized minimizing false negatives over raw accuracy. Different domains, same question.
      </p>
      <p className="text-lg text-gray-300 mb-8 leading-relaxed">
        Not every project has a real person on the other side. In a Kaggle-style competition the goal is simply the lowest error, so that is what I optimize. I try to know which kind of problem I am looking at.
      </p>
      <div className="flex gap-4">
        <a href="#bangunin" className="text-blue-400 hover:text-blue-300 font-medium underline underline-offset-4">Bangunin story</a>
        <span className="text-gray-500">|</span>
        <a href="#technical" className="text-blue-400 hover:text-blue-300 font-medium underline underline-offset-4">Medical classifiers</a>
      </div>
    </section>
  );
}