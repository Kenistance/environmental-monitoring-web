function Monitoring() {

  const indicators = [
    {
      title: "Project Progress Tracking",
      description:
        "We track implementation progress against planned milestones to ensure timely delivery of environmental projects.",
    },
    {
      title: "Environmental Impact Measurement",
      description:
        "We assess ecological, social, and economic impacts of projects using standardized indicators and field data.",
    },
    {
      title: "Compliance Monitoring",
      description:
        "We evaluate adherence to environmental laws, regulations, and approved project conditions.",
    },
    {
      title: "Data Collection & Reporting",
      description:
        "We gather field data, validate findings, and generate reports to support decision-making and accountability.",
    },
    {
      title: "Performance Evaluation",
      description:
        "We analyze project effectiveness and recommend improvements for future planning and implementation.",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">

      {/* Title */}
      <h1 className="text-5xl font-bold text-green-900 mb-6">
        Monitoring & Evaluation
      </h1>

      {/* Intro */}
      <p className="text-lg text-gray-700 mb-12 leading-relaxed">
        Our Monitoring and Evaluation framework ensures that environmental projects are tracked,
        assessed, and improved throughout their lifecycle. We focus on evidence-based reporting,
        accountability, and continuous improvement.
      </p>

      {/* Framework Grid */}
      <div className="grid md:grid-cols-2 gap-8">

        {indicators.map((item, index) => (
          <div
            key={index}
            className="bg-white border border-gray-100 rounded-2xl shadow-sm p-6 hover:shadow-md transition"
          >

            <h2 className="text-2xl font-bold text-green-900 mb-3">
              {item.title}
            </h2>

            <p className="text-gray-700 leading-relaxed">
              {item.description}
            </p>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Monitoring;