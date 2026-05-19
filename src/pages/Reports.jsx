function Reports() {

  const reports = [
    {
      title: "Annual Environmental Compliance Report",
      year: "2025",
      type: "Annual Report",
      description:
        "A comprehensive review of environmental compliance across monitored projects and sectors.",
    },
    {
      title: "Wetland Restoration Impact Study",
      year: "2024",
      type: "Impact Assessment",
      description:
        "Evaluation of ecological recovery in restored wetland ecosystems and biodiversity trends.",
    },
    {
      title: "Urban Waste Management Analysis",
      year: "2024",
      type: "Policy Report",
      description:
        "Assessment of municipal waste systems and recommendations for improved sustainability.",
    },
    {
      title: "Climate Adaptation Field Report",
      year: "2025",
      type: "Field Study",
      description:
        "Community-level analysis of climate resilience strategies and adaptation measures.",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">

      {/* Title */}
      <h1 className="text-5xl font-bold text-green-900 mb-6">
        Reports & Publications
      </h1>

      {/* Intro */}
      <p className="text-lg text-gray-700 mb-12 leading-relaxed">
        Our reports and publications document environmental assessments,
        project outcomes, policy reviews, and field studies. They provide
        evidence-based insights to support decision-making, transparency,
        and environmental accountability.
      </p>

      {/* Reports Grid */}
      <div className="grid md:grid-cols-2 gap-8">

        {reports.map((report, index) => (
          <div
            key={index}
            className="bg-white border border-gray-100 rounded-2xl shadow-sm p-6 hover:shadow-md transition"
          >

            {/* Year & Type */}
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm bg-green-100 text-green-800 px-3 py-1 rounded-full font-semibold">
                {report.year}
              </span>

              <span className="text-sm text-gray-500">
                {report.type}
              </span>
            </div>

            {/* Title */}
            <h2 className="text-2xl font-bold text-green-900 mb-3">
              {report.title}
            </h2>

            {/* Description */}
            <p className="text-gray-700 leading-relaxed">
              {report.description}
            </p>

            {/* Button */}
            <button className="mt-5 bg-green-900 text-white px-5 py-2 rounded-lg hover:bg-green-800 transition">
              View Report
            </button>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Reports;