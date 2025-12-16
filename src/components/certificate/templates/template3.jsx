export default function CsrTemplate({ certificateData }) {
    if (!certificateData) return null;

    const formatDate = (dateString) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        const day = date.getDate();
        const month = date.toLocaleDateString('en-US', { month: 'long' });
        const year = date.getFullYear();

        const getOrdinal = (n) => {
            const s = ["th", "st", "nd", "rd"];
            const v = n % 100;
            return n + (s[(v - 20) % 10] || s[v] || s[0]);
        };

        return `${getOrdinal(day)} ${month} ${year}`;
    };

    const formattedStartDate = formatDate(certificateData.startDate);
    const formattedEndDate = formatDate(certificateData.endDate);
    const issuedDate = new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    return (
        <div className="certificate-container bg-white border-8 border-blue-800 p-8 shadow-2xl relative print:shadow-none print:border-4 print:max-w-full print:mx-0">
            {/* Decorative Corner Elements */}
            <div className="absolute top-4 left-4 w-16 h-16 border-t-4 border-l-4 border-amber-500 print:border-2"></div>
            <div className="absolute top-4 right-4 w-16 h-16 border-t-4 border-r-4 border-amber-500 print:border-2"></div>
            <div className="absolute bottom-4 left-4 w-16 h-16 border-b-4 border-l-4 border-amber-500 print:border-2"></div>
            <div className="absolute bottom-4 right-4 w-16 h-16 border-b-4 border-r-4 border-amber-500 print:border-2"></div>

            {/* Header */}
            <div className="header flex justify-between items-start mb-8 border-b-4 border-blue-600 pb-6 print:border-b-2">
                <div className="flex-1">
                    {certificateData.instituteLogo ? (
                        <img src={certificateData.instituteLogo} alt="Institute Logo" className="h-20 object-contain print:h-16" />
                    ) : (
                        <div className="h-20 w-20 bg-gray-200 rounded flex items-center justify-center print:h-16 print:w-16">
                            <span className="text-gray-500 text-xs text-center">Institute Logo</span>
                        </div>
                    )}
                </div>

                <div className="flex-1 text-center">
                    <h1 className="text-4xl font-bold text-blue-900 mb-2 print:text-3xl">CERTIFICATE</h1>
                    <p className="text-lg text-blue-700 font-semibold uppercase print:text-base">OF COMPLETION</p>
                    <div className="w-32 h-1 bg-amber-500 mx-auto mt-3 print:h-0.5"></div>
                </div>

                <div className="flex-1 flex justify-end">
                    {certificateData.companyLogo ? (
                        <img src={certificateData.companyLogo} alt="Company Logo" className="h-20 object-contain print:h-16" />
                    ) : (
                        <div className="h-20 w-20 bg-gray-200 rounded flex items-center justify-center print:h-16 print:w-16">
                            <span className="text-gray-500 text-xs text-center">Company Logo</span>
                        </div>
                    )}
                </div>
            </div>

            {/* Body */}
            <div className="body text-center space-y-6 mb-12 print:space-y-4 print:mb-8">
                <p className="text-lg text-gray-700 print:text-base">This is to certify that</p>

                <div className="my-8 print:my-6">
                    <h2 className="text-4xl font-bold text-blue-900 border-b-4 border-amber-500 pb-4 inline-block px-8 uppercase print:text-3xl print:border-b-2 print:pb-2">
                        {certificateData.studentName}
                    </h2>
                </div>

                <div className="text-lg text-gray-800 leading-relaxed space-y-4 print:text-base print:space-y-2">
                    <p>
                        has successfully completed the <span className="font-bold text-blue-800">{certificateData.duration}</span> program in
                    </p>

                    <div className="my-6 py-4 border-t-2 border-b-2 border-blue-300 bg-blue-50 print:my-4 print:py-2">
                        <h3 className="text-2xl font-bold text-blue-900 print:text-xl">{certificateData.courseName}</h3>
                    </div>

                    <p>conducted by <span className="font-bold text-blue-900">{certificateData.instituteName}</span></p>

                    <p className="text-gray-700 mt-6 print:mt-4">The program was conducted from <span className="font-bold text-blue-900">{formattedStartDate}</span> to <span className="font-bold text-blue-900">{formattedEndDate}</span></p>
                </div>
            </div>

            {/* Signatures */}
            <div className="signatures mt-16 flex justify-around items-end px-4 print:mt-12">
                <div className="signature text-center">
                    {certificateData.signatures[0] ? (
                        <img src={certificateData.signatures[0]} alt="Authorized Signature" className="h-16 w-32 mx-auto mb-2 object-contain print:h-12" />
                    ) : (
                        <div className="h-16 w-32 mx-auto mb-2 bg-gray-100 rounded flex items-center justify-center print:h-12"><span className="text-gray-400 text-xs">Signature</span></div>
                    )}
                    <div className="border-t-2 border-gray-800 w-32 mx-auto pt-2 print:pt-1">
                        <p className="text-xs font-bold text-gray-900 uppercase">Authorized Signatory</p>
                        <p className="text-xs text-gray-600 mt-1 print:text-2xs">{certificateData.company}</p>
                    </div>
                </div>

                {certificateData.signatures[1] && (
                    <div className="signature text-center">
                        <img src={certificateData.signatures[1]} alt="Institute Signature" className="h-16 w-32 mx-auto mb-2 object-contain print:h-12" />
                        <div className="border-t-2 border-gray-800 w-32 mx-auto pt-2 print:pt-1">
                            <p className="text-xs font-bold text-gray-900 uppercase">Head of Institute</p>
                            <p className="text-xs text-gray-600 mt-1 print:text-2xs">{certificateData.instituteName}</p>
                        </div>
                    </div>
                )}

                {certificateData.signatures.slice(2).map((signature, index) => (
                    <div key={index} className="signature text-center">
                        {signature ? (
                            <img src={signature} alt={`Additional Signature ${index + 1}`} className="h-16 w-28 mx-auto mb-2 object-contain print:h-12" />
                        ) : (
                            <div className="h-16 w-28 mx-auto mb-2 bg-gray-100 rounded flex items-center justify-center print:h-12"><span className="text-gray-400 text-xs">Signature</span></div>
                        )}
                        <div className="border-t-2 border-gray-700 w-28 mx-auto pt-1">
                            <p className="text-xs font-bold text-gray-900 uppercase">{index === 0 ? 'Coordinator' : `Authority ${index + 1}`}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Footer */}
            <div className="footer mt-12 border-t-2 border-gray-300 pt-4 print:mt-8 print:pt-2">
                <div className="flex justify-between items-center text-xs text-gray-600 print:text-2xs">
                    <div>
                        <p className="font-bold text-gray-800">Certificate ID:</p>
                        <p className="font-mono">{certificateData.certificateId}</p>
                    </div>
                    <div className="text-center">
                        <p className="font-semibold text-gray-700">Verified and Authenticated</p>
                    </div>
                    <div className="text-right">
                        <p className="font-bold text-gray-800">Issued on:</p>
                        <p>{issuedDate}</p>
                    </div>
                </div>
            </div>

            {/* Watermark */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5 -z-10 print:opacity-10">
                <p className="text-6xl font-bold text-blue-900 transform -rotate-45 print:text-4xl">VERIFIED</p>
            </div>
        </div>
    );
}
