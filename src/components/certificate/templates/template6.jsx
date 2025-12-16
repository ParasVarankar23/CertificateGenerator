export default function CustomBasic({ certificateData }) {
    if (!certificateData) return null;

    return (
        <div className="bg-white p-8 rounded border">
            <div className="text-center mb-4">
                <h1 className="text-2xl font-bold">Custom Certificate</h1>
                <div className="mt-2 text-xl font-semibold">{certificateData.studentName}</div>
            </div>

            <div className="text-center">
                <div>{certificateData.courseName}</div>
                <div className="text-sm text-gray-500 mt-2">ID: {certificateData.certificateId}</div>
            </div>
        </div>
    );
}
