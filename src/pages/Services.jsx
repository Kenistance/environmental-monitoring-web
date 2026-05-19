function Services() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16">

      {/* Title */}
      <h1 className="text-5xl font-bold text-green-900 mb-6">
        Our Services
      </h1>

      {/* Intro */}
      <p className="text-lg text-gray-700 mb-12 leading-relaxed">
        We provide integrated environmental management services that support sustainable development,
        regulatory compliance, and effective project delivery. Our work combines technical expertise,
        policy guidance, and field-based monitoring to ensure environmental accountability.
      </p>

      {/* Services Grid */}
      <div className="grid md:grid-cols-2 gap-8">

        {/* Environmental Policy Advocacy */}
        <div className="p-6 bg-green-50 rounded-2xl shadow-sm">
          <h2 className="text-2xl font-bold text-green-900 mb-3">
            Environmental Policy Advocacy
          </h2>
          <p className="text-gray-700 leading-relaxed">
            We support the development, review, and implementation of environmental policies
            that promote sustainability, compliance, and responsible resource governance.
          </p>
        </div>

        {/* Environmental Impact Assessment */}
        <div className="p-6 bg-green-50 rounded-2xl shadow-sm">
          <h2 className="text-2xl font-bold text-green-900 mb-3">
            Environmental Impact Assessment (EIA)
          </h2>
          <p className="text-gray-700 leading-relaxed">
            We conduct detailed environmental assessments to evaluate the potential impacts
            of projects and recommend mitigation measures before implementation.
          </p>
        </div>

        {/* Project Planning */}
        <div className="p-6 bg-green-50 rounded-2xl shadow-sm">
          <h2 className="text-2xl font-bold text-green-900 mb-3">
            Project Planning & Design
          </h2>
          <p className="text-gray-700 leading-relaxed">
            We integrate environmental considerations into project planning to ensure sustainability,
            efficiency, and risk reduction from the earliest stages.
          </p>
        </div>

        {/* Monitoring & Evaluation */}
        <div className="p-6 bg-green-50 rounded-2xl shadow-sm">
          <h2 className="text-2xl font-bold text-green-900 mb-3">
            Monitoring & Evaluation (M&E)
          </h2>
          <p className="text-gray-700 leading-relaxed">
            We track project performance, measure environmental outcomes, and provide
            data-driven insights for continuous improvement and accountability.
          </p>
        </div>

        {/* Occupational Health & Safety */}
        <div className="p-6 bg-green-50 rounded-2xl shadow-sm md:col-span-2">
          <h2 className="text-2xl font-bold text-green-900 mb-3">
            Occupational Health & Safety (OHS)
          </h2>
          <p className="text-gray-700 leading-relaxed">
            We ensure safe working environments through risk assessments, safety training,
            compliance audits, and emergency preparedness planning for field and project operations.
          </p>
        </div>

      </div>
    </div>
  );
}

export default Services;