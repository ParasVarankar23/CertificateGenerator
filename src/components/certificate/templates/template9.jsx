export default function InternsEliteTemplate({ certificateData }) {
    if (!certificateData) return null;

    const fmt = (d) =>
        d
            ? new Date(d).toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "long",
                year: "numeric",
            })
            : "";
    const issued = new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "long",
        year: "numeric",
    });

    return (
        <div className="w-[1000px] bg-white border-[8px] border-[#e8ecf5] rounded-xl shadow-md mx-auto p-10 font-sans relative overflow-hidden">
            {/* Top Banner */}
            <div className="absolute top-0 left-0 w-full h-3 bg-yellow-400" />

            {/* Logo and Header */}
            <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <div className="text-2xl font-bold text-indigo-700">
                        <span className="text-yellow-400">i</span>nterns
                        <span className="text-yellow-400">Elite</span>
                    </div>
                </div>
                <div className="text-4xl font-extrabold text-indigo-700 italic">SN</div>
            </div>

            {/* Title */}
            <div className="text-center mt-6">
                <h1 className="text-4xl font-extrabold text-indigo-700 tracking-wide">
                    CERTIFICATE
                </h1>
                <h2 className="text-lg font-semibold text-yellow-500 -mt-2">
                    OF INTERNSHIP
                </h2>
            </div>

            {/* Recipient Name */}
            <div className="text-center mt-8">
                <p className="text-gray-600 tracking-wide text-lg">
                    THIS CERTIFICATE IS PROUDLY PRESENTED TO
                </p>
                <h2 className="text-3xl font-extrabold text-gray-900 mt-2 underline underline-offset-4">
                    {certificateData.studentName || "PARAS PRAMOD VARANKAR"}
                </h2>
            </div>

            {/* Body Text */}
            <div className="text-center mt-6 text-gray-700 text-lg leading-relaxed max-w-[850px] mx-auto">
                <p>
                    "This certificate proudly acknowledges the completion of an internship
                    in{" "}
                    <span className="font-semibold text-gray-900">
                        {certificateData.courseName || "Full Stack Web Development"}
                    </span>{" "}
                    from{" "}
                    <span className="font-semibold">
                        {fmt(certificateData.startDate) || "20th April, 2024"}
                    </span>{" "}
                    to{" "}
                    <span className="font-semibold">
                        {fmt(certificateData.endDate) || "22nd June, 2024"}
                    </span>
                    . During the internship, the student has demonstrated commendable
                    dedication, hard work, and exceptional intelligence, making a
                    significant contribution to the program."
                </p>
            </div>

            {/* Seal, Signature, and Date */}
            <div className="flex justify-between items-center mt-12 px-8">
                {/* Date */}
                <div className="text-center">
                    <p className="font-semibold text-gray-800 border-t-2 border-gray-500 inline-block px-3">
                        {certificateData.issueDate || "27/06/2024"}
                    </p>
                    <p className="text-xs text-gray-500 mt-1 tracking-wide">DATE</p>
                </div>

                {/* Seal */}
                <div className="flex flex-col items-center">
                    <div className="w-16 h-16 rounded-full border-4 border-yellow-400 flex items-center justify-center">
                        <div className="text-yellow-400 text-3xl font-extrabold">★</div>
                    </div>
                    <p className="text-sm text-gray-600 mt-2">Verified Certificate</p>
                </div>

                {/* Signature */}
                <div className="text-center">
                    <p className="text-sm italic text-gray-800 font-semibold">
                        {certificateData.signPerson || "Suman Kumar"}
                    </p>
                    <p className="text-xs text-gray-500 mt-1 tracking-wide">
                        FOUNDER & CEO
                    </p>
                </div>
            </div>

            {/* Bottom Section */}
            <div className="mt-8 flex justify-between items-center text-xs text-gray-600">
                <div>
                    <p>
                        CERTIFICATE ID: {certificateData.certificateId || "IT/2024/FSWD-A1/3292"}
                    </p>
                    <p>www.internselite.com</p>
                </div>
                <div className="text-right">
                    <span className="px-3 py-1 bg-blue-600 text-white rounded text-xs font-semibold">
                        Verified Certificate
                    </span>
                </div>
            </div>
        </div>
    );
}

