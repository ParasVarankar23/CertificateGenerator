export default function GoogleTemplate({ certificateData }) {
    if (!certificateData) return null;

    const format = (d) => d ? new Date(d).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
    const issued = new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' });

    return (
        <div className="bg-white border-4 border-gray-200 p-10 shadow-lg relative print:border-2">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                    {certificateData.instituteLogo ? (
                        <img src={certificateData.instituteLogo} alt="Institute" className="h-16 object-contain" />
                    ) : (
                        <div className="h-16 w-16 bg-gray-100 rounded flex items-center justify-center">Logo</div>
                    )}
                    <div>
                        <div className="text-sm text-gray-600 uppercase">Issued by</div>
                        <div className="text-lg font-bold text-gray-800">{certificateData.instituteName}</div>
                    </div>
                </div>

                {certificateData.companyLogo ? (
                    <img src={certificateData.companyLogo} alt="Company" className="h-12 object-contain" />
                ) : (
                    <div className="h-12 w-12 bg-gray-100 rounded" />
                )}
            </div>

            <div className="text-center py-6">
                <h1 className="text-3xl font-extrabold text-gray-900">Certificate of Completion</h1>
                <p className="mt-3 text-gray-700">This certificate is proudly presented to</p>
                <div className="mt-4 text-2xl font-bold text-gray-900">{certificateData.studentName}</div>
                <p className="mt-3 text-gray-700">for successfully completing the</p>
                <div className="mt-2 px-6 py-3 bg-gray-50 inline-block rounded-lg border border-gray-200">
                    <div className="font-semibold">{certificateData.courseName}</div>
                    <div className="text-sm text-gray-500">{certificateData.duration}</div>
                </div>
            </div>

            <div className="flex justify-between items-center mt-8">
                <div>
                    <div className="text-xs text-gray-600">Certificate ID</div>
                    <div className="font-mono text-sm">{certificateData.certificateId}</div>
                </div>
                <div className="text-center">
                    <div className="text-sm font-semibold">Verified</div>
                    <div className="text-xs text-gray-500">Issued on {issued}</div>
                </div>
                <div className="flex space-x-6">
                    {certificateData.signatures.slice(0, 2).map((sig, i) => (
                        <div key={i} className="text-center">
                            {sig ? (
                                <img src={sig} alt={`sig-${i}`} className="h-12 object-contain" />
                            ) : (
                                <div className="h-12 w-24 bg-gray-100" />
                            )}
                            <div className="text-xs text-gray-600 mt-1">{i === 0 ? certificateData.company : 'Institute'}</div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

