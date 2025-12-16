export default function GoogleDesign({ certificateData }) {
    if (!certificateData) return null;

    const issued = new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' });

    return (
        <div className="bg-white p-8 rounded-lg border-2 border-gray-100 shadow-sm">
            <div className="text-center mb-6">
                <h1 className="text-2xl font-bold text-gray-900">Completion Certificate</h1>
                <p className="text-sm text-gray-500">Awarded to</p>
                <div className="mt-3 text-2xl font-semibold">{certificateData.studentName}</div>
            </div>

            <div className="flex items-center justify-center gap-4 mb-6">
                <div className="px-4 py-3 bg-gradient-to-r from-green-100 to-blue-100 rounded">{certificateData.courseName}</div>
            </div>

            <div className="flex justify-between items-center">
                <div className="text-xs text-gray-600">Institute: <span className="font-semibold">{certificateData.instituteName}</span></div>
                <div className="text-right">
                    <div className="text-xs text-gray-600">Issued on</div>
                    <div className="font-mono text-sm">{issued}</div>
                </div>
            </div>

            <div className="mt-6 flex justify-end gap-6">
                {certificateData.signatures.slice(0, 2).map((s, i) => (
                    <div key={i} className="text-center">
                        {s ? <img src={s} alt={`sig-${i}`} className="h-12" /> : <div className="h-12 w-28 bg-gray-100" />}
                        <div className="text-xs text-gray-600 mt-1">{i === 0 ? 'Authorized' : 'Institute'}</div>
                    </div>
                ))}
            </div>
        </div>
    );
}

