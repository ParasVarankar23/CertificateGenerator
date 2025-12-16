export default function MicrosoftTechnical({ certificateData }) {
    if (!certificateData) return null;

    const issued = new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' });

    return (
        <div className="bg-white p-8 border-l-4 border-sky-600 rounded-md shadow-sm">
            <div className="flex justify-between items-center mb-4">
                <div className="text-sm text-gray-600">{certificateData.instituteName}</div>
                <div className="text-xs text-gray-500">{issued}</div>
            </div>

            <div className="text-center py-6">
                <h1 className="text-2xl font-bold">Certificate</h1>
                <div className="mt-4 text-xl font-semibold">{certificateData.studentName}</div>
                <div className="mt-2 text-gray-700">{certificateData.courseName}</div>
            </div>

            <div className="flex justify-between items-center mt-6">
                <div className="text-xs">ID: <span className="font-mono">{certificateData.certificateId}</span></div>
                <div className="flex gap-4">
                    {certificateData.signatures.slice(0, 2).map((s, i) => (
                        <div key={i}>{s ? <img src={s} alt={`sig-${i}`} className="h-10" /> : <div className="h-10 w-20 bg-gray-100" />}</div>
                    ))}
                </div>
            </div>
        </div>
    );
}

