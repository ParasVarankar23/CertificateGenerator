export default function AwsModern({ certificateData }) {
    if (!certificateData) return null;

    const issued = new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' });

    return (
        <div className="bg-white p-8 rounded-lg shadow-inner border-t-4 border-orange-400">
            <div className="text-center">
                <h1 className="text-2xl font-bold">AWS Modern Certificate</h1>
                <div className="mt-3 text-xl font-semibold">{certificateData.studentName}</div>
                <div className="text-sm text-gray-500">{certificateData.courseName}</div>
                <div className="text-xs text-gray-400 mt-2">Issued: {issued}</div>
            </div>
        </div>
    );
}
