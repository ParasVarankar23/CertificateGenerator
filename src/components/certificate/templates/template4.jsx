export default function CsrModern({ certificateData }) {
    if (!certificateData) return null;

    const fmt = (d) => d ? new Date(d).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' }) : '';

    return (
        <div className="bg-white p-10 rounded-2xl shadow-lg border-l-8 border-amber-400 print:shadow-none">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                    {certificateData.instituteLogo ? <img src={certificateData.instituteLogo} alt="inst" className="h-14" /> : <div className="h-14 w-14 bg-gray-100 rounded" />}
                    <div>
                        <div className="text-sm text-gray-500">{certificateData.instituteName}</div>
                        <div className="text-xs text-gray-400">Certificate</div>
                    </div>
                </div>
                {certificateData.companyLogo ? <img src={certificateData.companyLogo} alt="comp" className="h-12" /> : <div className="h-12 w-12 bg-gray-100 rounded" />}
            </div>

            <div className="text-center py-8">
                <h1 className="text-3xl font-bold text-gray-900">Certificate of Achievement</h1>
                <p className="mt-2 text-gray-600">Presented to</p>
                <div className="mt-4 text-2xl font-semibold">{certificateData.studentName}</div>
                <p className="mt-3 text-gray-700">For completing <span className="font-bold">{certificateData.courseName}</span></p>
                <p className="text-sm text-gray-500 mt-2">Duration: {certificateData.duration}</p>
            </div>

            <div className="flex justify-between items-center mt-8">
                <div className="text-xs text-gray-600">ID: <span className="font-mono">{certificateData.certificateId}</span></div>
                <div className="flex gap-6">
                    {certificateData.signatures.slice(0, 2).map((s, i) => (
                        <div key={i} className="text-center">
                            {s ? <img src={s} alt={`sig-${i}`} className="h-10" /> : <div className="h-10 w-24 bg-gray-100" />}
                            <div className="text-xs text-gray-600 mt-1">{i === 0 ? certificateData.company : 'Institute'}</div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
