export default function PillaiClassic({ certificateData }) {
    if (!certificateData) return null;

    return (
        <div className="bg-white p-8 border-2 border-gray-300 rounded-none">
            {/* Header Section */}
            <div className="text-center mb-6 border-b-2 border-gray-300 pb-4">
                <div className="text-sm font-bold text-gray-900 mb-1">
                    MAHATMA EDUCATION SOCIETY'S
                </div>
                <div className="text-lg font-bold text-gray-900 mb-1">
                    PILLAI COLLEGE OF ARTS, COMMERCE & SCIENCE (AUTONOMOUS)
                </div>
                <div className="text-xs text-gray-700 space-y-1">
                    <div>AFFILIATED TO UNIVERSITY OF MUMBAI</div>
                    <div>NAAC ACCREDITED 'A' GRADE (III CYCLE)</div>
                    <div>BEST COLLEGE AWARD BY UNIVERSITY OF MUMBAI</div>
                    <div>ISO 9001:2015 CERTIFIED</div>
                </div>
            </div>

            {/* Department Section */}
            <div className="text-center mb-8">
                <div className="text-md font-bold text-gray-900 border-t-2 border-b-2 border-gray-300 py-2">
                    Department of Skill Development & Entrepreneurship
                </div>
            </div>

            {/* Certificate Title */}
            <div className="text-center mb-8">
                <div className="text-xl font-bold text-gray-900 underline mb-2">
                    Course Completion Certificate
                </div>
            </div>

            {/* Student Name */}
            <div className="text-center mb-6">
                <div className="text-2xl font-bold text-gray-900 border-b-2 border-gray-300 pb-2 inline-block px-8">
                    {certificateData.studentName}
                </div>
            </div>

            {/* Course Completion Text */}
            <div className="text-center mb-8 text-gray-800">
                <div className="mb-2">has successfully completed</div>
                <div className="text-xl font-bold mb-2">{certificateData.courseName}</div>
                <div className="text-sm">
                    an online course of 30 hrs. authorised by Pillai College of Arts, Commerce & Science (Autonomous) on {certificateData.completionDate}.
                </div>
            </div>

            {/* Signature Section */}
            <div className="text-center mt-12">
                <div className="mb-2">_________________________</div>
                <div className="text-sm font-bold">Dr(CA). Gajanan Wader</div>
                <div className="text-xs">PRINCIPAL</div>
            </div>

            {/* Footer - Certificate ID */}
            <div className="text-center mt-8 text-xs text-gray-600">
                Certificate ID: {certificateData.certificateId}
            </div>
        </div>
    );
}

