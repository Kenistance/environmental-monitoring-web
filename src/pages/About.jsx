function About() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16">

      {/* Title */}
      <h1 className="text-5xl font-bold text-green-900 mb-10">
        About Us
      </h1>

      {/* Intro */}
      <p className="text-lg text-gray-700 leading-relaxed mb-12">
        We are committed to strengthening environmental governance through
        structured policy advocacy, impact assessment, project planning,
        monitoring and evaluation, and occupational health and safety systems.
        Our work supports sustainable development by ensuring that environmental
        considerations are integrated into every stage of project design and implementation.
      </p>

      {/* Sections Grid */}
      <div className="grid md:grid-cols-2 gap-8">

        {/* Environmental Policy Advocacy */}
        <div className="p-6 bg-green-50 rounded-2xl shadow-sm">
          <h2 className="text-2xl font-bold text-green-900 mb-3">
            Environmental Policy Advocacy
          </h2>
          <p className="text-gray-700 leading-relaxed">
            We support the development and implementation of environmental policies
            that promote sustainability, regulatory compliance, and responsible resource use.
            Our work ensures that environmental decisions are inclusive, practical,
            and aligned with national and global standards.
          </p>
        </div>

        {/* Environmental Impact Assessment */}
        <div className="p-6 bg-green-50 rounded-2xl shadow-sm">
          <h2 className="text-2xl font-bold text-green-900 mb-3">
            Environmental Impact Assessment (EIA)
          </h2>
          <p className="text-gray-700 leading-relaxed">
            We evaluate the potential environmental effects of proposed projects before implementation,
            assessing ecological, social, and resource impacts to ensure compliance and sustainability.
          </p>
        </div>

        {/* Project Planning */}
        <div className="p-6 bg-green-50 rounded-2xl shadow-sm">
          <h2 className="text-2xl font-bold text-green-900 mb-3">
            Project Planning
          </h2>
          <p className="text-gray-700 leading-relaxed">
            We integrate environmental considerations into project planning from the start,
            ensuring that objectives, risks, and sustainability goals are clearly defined
            and aligned with implementation strategies.
          </p>
        </div>

        {/* Monitoring & Evaluation */}
        <div className="p-6 bg-green-50 rounded-2xl shadow-sm">
          <h2 className="text-2xl font-bold text-green-900 mb-3">
            Monitoring and Evaluation (M&E)
          </h2>
          <p className="text-gray-700 leading-relaxed">
            We track project performance, evaluate environmental outcomes,
            and provide evidence-based insights to improve accountability
            and decision-making throughout project lifecycles.
          </p>
        </div>

        {/* Occupational Health & Safety */}
        <div className="p-6 bg-green-50 rounded-2xl shadow-sm md:col-span-2">
          <h2 className="text-2xl font-bold text-green-900 mb-3">
            Occupational Health and Safety (OHS)
          </h2>
          <p className="text-gray-700 leading-relaxed">
            We prioritize safety in all environmental and field operations through
            risk assessments, safety training, compliance monitoring, and emergency preparedness.
            Our goal is to ensure safe working environments for all stakeholders involved in projects.
          </p>
        </div>

      </div>
    </div>
  );
}

export default About;