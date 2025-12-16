export default function SkillIndiaNational({ certificateData }) {
    if (!certificateData) return null;

    return (
        <div className="bg-white p-8 rounded shadow-sm border">
            <div className="text-center mb-4">
                <h1 className="text-xl font-bold text-green-700">Skill India - National</h1>
                <div className="mt-2 text-2xl font-semibold">{certificateData.studentName}</div>
            </div>

            <div className="text-center">
                <div className="text-gray-700">Completed: <span className="font-bold">{certificateData.courseName}</span></div>
                <div className="text-sm text-gray-500 mt-2">Duration: {certificateData.duration}</div>
            </div>
        </div>
    );
}

