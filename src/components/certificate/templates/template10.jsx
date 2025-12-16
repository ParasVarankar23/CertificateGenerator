export default function InternsEliteModernCertificate({ certificateData }) {
    if (!certificateData) return null;

    const issued = new Date().toLocaleDateString("en-US", {
        day: "numeric",
        month: "long",
        year: "numeric",
    });

    return (
        <div className="relative w-[900px] mx-auto bg-gradient-to-b from-[#ffffff] to-[#f8f9fb] p-12 rounded-2xl shadow-2xl border-[10px] border-[#e6e8eb]">
            {/* Header Section */}
            <div className="text-center">
                <h1 className="text-5xl font-extrabold text-[#1e3c72] uppercase tracking-wide">
                    Certificate
                </h1>
                <p className="text-lg font-medium text-gray-600 mt-1 tracking-wide">
                    of Appreciation
                </p>
            </div>

            {/* Recipient Info */}
            <div className="text-center mt-10">
                <p className="text-gray-600 tracking-wide text-lg">
                    This certificate is proudly presented to
                </p>
                <h2 className="text-4xl font-bold text-[#d4a017] mt-4 font-serif italic">
                    {certificateData.studentName || "Paras Varankar"}
                </h2>
                <p className="mt-5 text-gray-700 max-w-[700px] mx-auto leading-relaxed">
                    In recognition of successfully completing the{" "}
                    <span className="font-semibold text-[#1e3c72]">
                        {certificateData.courseName || "Web Development Internship"}
                    </span>
                    , demonstrating dedication, excellence, and outstanding performance
                    throughout the training period.
                </p>
            </div>

            {/* Award Circle */}
            <div className="flex justify-center mt-12">
                <div className="w-28 h-28 bg-gradient-to-b from-[#fffaf2] to-[#f1d27a] border-[6px] border-[#d4a017] rounded-full flex flex-col items-center justify-center shadow-md">
                    <p className="text-[#1e3c72] text-xs font-bold tracking-wider">
                        AWARD
                    </p>
                    <p className="text-[#1e3c72] text-2xl font-extrabold">2025</p>
                </div>
            </div>

            {/* Signatures */}
            <div className="flex justify-between items-end mt-16 px-12">
                {/* Left Signature */}
                <div className="text-center">
                    {certificateData.signatures?.[0] ? (
                        <img
                            src={certificateData.signatures[0]}
                            alt="Coordinator"
                            className="h-16 mx-auto rounded-md shadow-sm object-cover"
                        />
                    ) : (
                        <div className="h-16 w-24 bg-gray-100 mx-auto rounded"></div>
                    )}
                    <p className="mt-2 text-sm font-semibold text-gray-800 border-t border-gray-400 pt-1">
                        Coordinator
                    </p>
                </div>

                {/* Right Signature */}
                <div className="text-center">
                    {certificateData.signatures?.[1] ? (
                        <img
                            src={certificateData.signatures[1]}
                            alt="CEO"
                            className="h-16 mx-auto rounded-md shadow-sm object-cover"
                        />
                    ) : (
                        <div className="h-16 w-24 bg-gray-100 mx-auto rounded"></div>
                    )}
                    <p className="mt-2 text-sm font-semibold text-gray-800 border-t border-gray-400 pt-1">
                        Founder & CEO
                    </p>
                </div>
            </div>

            {/* Footer */}
            <div className="text-center mt-10 text-xs text-gray-600 border-t border-gray-300 pt-3">
                <p>{certificateData.instituteName || "InternsElite Edutech"} | Verified Certificate</p>
                <p className="text-gray-500 mt-1">{issued}</p>
            </div>
        </div>
    );
}

