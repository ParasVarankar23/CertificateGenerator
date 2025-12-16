export default function AwsCloud({ certificateData }) {
    if (!certificateData) return null;

    return (
        <div className="bg-white p-8 rounded-lg border-2 border-gray-100 shadow-md">
            <div className="flex justify-between items-center mb-4">
                <div className="text-sm text-gray-600">{certificateData.instituteName}</div>
                <div className="text-xs text-gray-500">{certificateData.certificateId}</div>
            </div>

            <div className="text-center py-6">
                <h1 className="text-2xl font-bold">Cloud Program Certificate</h1>
                <div className="mt-3 text-xl font-semibold">{certificateData.studentName}</div>
                <div className="mt-2 text-gray-700">{certificateData.courseName}</div>
            </div>

            <div className="flex justify-end gap-6 mt-6">
                {certificateData.signatures.slice(0, 2).map((s, i) => (
                    <div key={i}>{s ? <img src={s} alt={`sig-${i}`} className="h-12" /> : <div className="h-12 w-24 bg-gray-100" />}</div>
                ))}
            </div>
        </div>
    );
}
