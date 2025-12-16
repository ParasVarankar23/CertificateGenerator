"use client";
import { useState } from "react";
import CertificateForm from "@/components/certificate/certificateForm";
import CertificatePreview from "@/components/certificate/certificatePreview";

export default function Home() {
    const [certificateData, setCertificateData] = useState(null);
    const [showPreview, setShowPreview] = useState(false);

    const handleGenerateCertificate = (data) => {
        setCertificateData(data);
        setShowPreview(true);
        setTimeout(() => {
            document
                .getElementById("certificate-preview")
                ?.scrollIntoView({ behavior: "smooth" });
        }, 100);
    };

    const handleBackToForm = () => {
        setShowPreview(false);
        document
            .getElementById("certificate-form")
            ?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <main className="min-h-screen bg-white text-gray-800">
            {/* Top Navigation */}
            <div className="sticky top-0 z-10 bg-white shadow-md py-4">
                <div className="max-w-7xl mx-auto px-4 flex justify-center gap-6">
                    <button
                        onClick={() =>
                            document
                                .getElementById("certificate-form")
                                ?.scrollIntoView({ behavior: "smooth" })
                        }
                        className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 ${!showPreview
                                ? "bg-blue-600 text-white shadow-md hover:bg-blue-700"
                                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                            }`}
                    >
                        Create Certificate
                    </button>
                    <button
                        onClick={() =>
                            document
                                .getElementById("certificate-preview")
                                ?.scrollIntoView({ behavior: "smooth" })
                        }
                        className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 ${showPreview
                                ? "bg-blue-600 text-white shadow-md hover:bg-blue-700"
                                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                            }`}
                    >
                        Preview Certificate
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-5xl mx-auto py-12 px-6 bg-white">
                {/* Header */}
                <div className="text-center mb-10">
                    <h1 className="text-4xl font-bold text-gray-900 mb-2">
                        Certificate Generator
                    </h1>
                    <p className="text-gray-600 text-lg">
                        Create professional certificates in minutes
                    </p>
                </div>

                {/* Certificate Form Section */}
                <section
                    id="certificate-form"
                >
                    <CertificateForm onGenerate={handleGenerateCertificate} />
                </section>

                {/* Certificate Preview Section */}
                {showPreview && (
                    <section
                        id="certificate-preview"
                        className="bg-white rounded-2xl shadow-md p-8 mb-16 border border-gray-200"
                    >
                        <div className="text-center mb-8">
                            <h2 className="text-3xl font-bold text-gray-900 mb-2">
                                Certificate Preview
                            </h2>
                            <p className="text-gray-600">
                                Review your certificate before downloading
                            </p>
                        </div>

                        <CertificatePreview certificateData={certificateData} />

                        <div className="text-center mt-10 space-x-4">
                            <button
                                onClick={handleBackToForm}
                                className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-lg font-semibold shadow-md hover:shadow-lg transition-all"
                            >
                                Edit Certificate
                            </button>
                            <button
                                onClick={() => window.print()}
                                className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold shadow-md hover:shadow-lg transition-all"
                            >
                                Print Certificate
                            </button>
                        </div>
                    </section>
                )}
            </div>
        </main>
    );
}
