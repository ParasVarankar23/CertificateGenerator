export default function CustomArtistic({ certificateData }) {
    if (!certificateData) return null;

    return (
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-8 rounded-xl">
            <div className="text-center mb-6">
                <h1 className="text-2xl font-extrabold text-purple-700">Artistic Certificate</h1>
                <div className="mt-3 text-2xl font-semibold">{certificateData.studentName}</div>
            </div>

            <div className="text-center">
                <div className="font-bold">{certificateData.courseName}</div>
                <div className="text-sm text-gray-500 mt-2">Certificate ID: {certificateData.certificateId}</div>
            </div>
        </div>
    );
}
