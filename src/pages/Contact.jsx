function Contact() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16">

      {/* Title */}
      <h1 className="text-5xl font-bold text-green-900 mb-6">
        Contact Us
      </h1>

      {/* Intro */}
      <p className="text-lg text-gray-700 mb-12 leading-relaxed">
        Clean Environment Ltd is committed to environmental stewardship, project monitoring,
        and sustainable development. Reach out to us for collaborations, inquiries, or support.
      </p>

      {/* Contact Cards */}
      <div className="grid md:grid-cols-2 gap-8">

        {/* Phone */}
        <div className="bg-green-50 p-6 rounded-2xl shadow-sm">
          <h2 className="text-2xl font-bold text-green-900 mb-3">
            Phone
          </h2>
          <p className="text-gray-700 text-lg">
            +254721409873
          </p>
        </div>

        {/* Email */}
        <div className="bg-green-50 p-6 rounded-2xl shadow-sm">
          <h2 className="text-2xl font-bold text-green-900 mb-3">
            Email
          </h2>
          <p className="text-gray-700 text-lg">
            cleanerafrica.com
          </p>
        </div>

        {/* Organization */}
        <div className="bg-green-50 p-6 rounded-2xl shadow-sm md:col-span-2">
          <h2 className="text-2xl font-bold text-green-900 mb-3">
            Organization
          </h2>
          <p className="text-gray-700 text-lg">
            Clean Environment Ltd
          </p>
        </div>

      </div>
    </div>
  );
}

export default Contact;