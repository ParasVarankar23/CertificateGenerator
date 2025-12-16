export default function MicrosoftProfessional({ certificateData }) {
    if (!certificateData) return null;

    const issued = new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' });

    return (
        <div className="bg-white p-8 rounded shadow-sm border">
            <div className="text-center mb-6">
                <h1 className="text-2xl font-bold text-blue-800">Microsoft Professional Certificate</h1>
                <div className="mt-3 text-xl font-semibold">{certificateData.studentName}</div>
            </div>

            <div className="text-center">
                <div className="text-gray-700">Completed: <span className="font-bold">{certificateData.courseName}</span></div>
                <div className="text-sm text-gray-500 mt-2">Issued on {issued}</div>
            </div>

            <div className="flex justify-between items-center mt-8">
                <div className="text-xs">Institute: {certificateData.instituteName}</div>
                <div className="font-mono">{certificateData.certificateId}</div>
            </div>
        </div>
    );
}

