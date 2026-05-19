import { motion } from "framer-motion";

function StatsSection() {
  const stats = [
    {
      number: "120+",
      label: "Environmental Projects",
    },
    {
      number: "45",
      label: "Policy Evaluations",
    },
    {
      number: "30",
      label: "Community Programs",
    },
    {
      number: "15",
      label: "Research Publications",
    },
  ];

  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-4 gap-8">

          {stats.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-green-50 rounded-2xl p-8 text-center shadow-md"
            >
              <h2 className="text-4xl font-bold text-green-900">
                {item.number}
              </h2>

              <p className="mt-4 text-gray-700">
                {item.label}
              </p>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default StatsSection;