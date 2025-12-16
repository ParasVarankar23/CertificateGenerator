"use client";
import { useState } from "react";

export default function CertificateForm({ onGenerate }) {
    const [form, setForm] = useState({
        studentName: "",
        courseName: "",
        instituteName: "",
        instituteLogo: null,
        startDate: "",
        endDate: "",
        duration: "",
        company: "",
        template: "",
        templateId: "",
        signatures: [],
        additionalSignatures: 0
    });

    const templateOptions = [
        { id: 'template1', label: 'Template 1 — AWS Cloud' },
        { id: 'template2', label: 'Template 2 — AWS Modern' },
        { id: 'template3', label: 'Template 3 — CSR' },
        { id: 'template4', label: 'Template 4 — CSR Modern' },
        { id: 'template5', label: 'Template 5 — Custom Artistic' },
        { id: 'template6', label: 'Template 6 — Custom Basic' },
        { id: 'template7', label: 'Template 7 — Google Corporate' },
        { id: 'template8', label: 'Template 8 — Google Design' },
        { id: 'template9', label: 'Template 9 — Interns Elite Standard' },
        { id: 'template10', label: 'Template 10 — Interns Elite Elegant' },
        { id: 'template11', label: 'Template 11 — Microsoft Professional' },
        { id: 'template12', label: 'Template 12 — Microsoft Technical' },
        { id: 'template13', label: 'Template 13 — Pillai Classic' },
        { id: 'template14', label: 'Template 14 — Pillai Heritage' },
        { id: 'template15', label: 'Template 15 — SkillIndia National' },
        { id: 'template16', label: 'Template 16 — SkillIndia Standard' }
    ];

    const companyLogos = {
        CSRBOX: "/logos/csrbox-logo.png",
        InternsElite: "/logos/internselite-logo.png",
        Pillai: "/logos/pillai-logo.png",
        Google: "/logos/google-logo.png",
        Microsoft: "/logos/microsoft-logo.png",
        AWS: "/logos/aws-logo.png",
        SkillIndia: "/logos/skillindia-logo.png",
        Custom: "/logos/default-logo.png"
    };

    const calculateDuration = (startDate, endDate) => {
        if (!startDate || !endDate) return '';
        const start = new Date(startDate);
        const end = new Date(endDate);
        const diffTime = Math.abs(end - start);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        const diffHours = diffDays * 8;
        return `${diffDays} days (${diffHours} hours)`;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        if (name === "startDate" || name === "endDate") {
            const updatedForm = {
                ...form,
                [name]: value,
                duration: calculateDuration(
                    name === "startDate" ? value : form.startDate,
                    name === "endDate" ? value : form.endDate
                )
            };
            setForm(updatedForm);
        } else if (name === "additionalSignatures") {
            const count = parseInt(value) || 0;
            const newSignatures = Array(count + 1).fill(null);
            newSignatures[0] = form.signatures[0];
            setForm(prev => ({
                ...prev,
                additionalSignatures: count,
                signatures: newSignatures
            }));
        } else if (name === "company") {
            setForm(prev => ({ ...prev, company: value }));
        } else {
            setForm(prev => ({ ...prev, [name]: value }));
        }
    };

    const handleSignature = (e, index = 0) => {
        const file = e.target.files[0];
        if (file) {
            const signatureUrl = URL.createObjectURL(file);
            const newSignatures = [...form.signatures];
            newSignatures[index] = signatureUrl;
            setForm(prev => ({ ...prev, signatures: newSignatures }));
        }
    };

    const handleInstituteLogo = (e) => {
        const file = e.target.files[0];
        if (file) {
            const logoUrl = URL.createObjectURL(file);
            setForm(prev => ({ ...prev, instituteLogo: logoUrl }));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const companyKey = Object.keys(companyLogos).find(k => k.toLowerCase() === (form.company || '').toLowerCase());
        const companyLogo = (companyKey && companyLogos[companyKey]) || "/logos/default-logo.png";

        const selectedTemplate = templateOptions.find(t => t.id === form.templateId)?.label || form.template;

        const certificateData = {
            ...form,
            template: selectedTemplate,
            companyLogo,
            certificateId: `CERT-${Math.random().toString(36).substr(2, 9).toUpperCase()}`
        };

        onGenerate(certificateData);
    };

    return (
        <div className="max-w-4xl mx-auto bg-white">
            <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 space-y-8">

                {/* Personal Information */}
                <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Personal Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                            <input
                                name="studentName"
                                required
                                value={form.studentName}
                                onChange={handleChange}
                                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none transition"
                                placeholder="Enter full name"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Course / Internship Title *</label>
                            <input
                                name="courseName"
                                required
                                value={form.courseName}
                                onChange={handleChange}
                                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none transition"
                                placeholder="e.g., Web Development Internship"
                            />
                        </div>
                    </div>
                </div>

                {/* Institute Details */}
                <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Institute Details</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Institute Name *</label>
                            <input
                                name="instituteName"
                                required
                                value={form.instituteName}
                                onChange={handleChange}
                                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none transition"
                                placeholder="Enter institute name"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Institute Logo</label>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleInstituteLogo}
                                className="w-full border border-gray-300 rounded-lg px-4 py-2.5"
                            />
                        </div>
                    </div>
                </div>

                {/* Program Duration */}
                <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Program Duration</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Start Date *</label>
                            <input
                                type="date"
                                name="startDate"
                                required
                                value={form.startDate}
                                onChange={handleChange}
                                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none transition"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">End Date *</label>
                            <input
                                type="date"
                                name="endDate"
                                required
                                value={form.endDate}
                                onChange={handleChange}
                                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none transition"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Duration</label>
                            <input
                                name="duration"
                                value={form.duration}
                                readOnly
                                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 bg-gray-50 text-gray-600"
                                placeholder="Auto-calculated"
                            />
                        </div>
                    </div>
                </div>

                {/* Organization & Template */}
                <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Organization & Design</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Issuing Organization *</label>
                            <input
                                name="company"
                                required
                                value={form.company}
                                onChange={handleChange}
                                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none transition"
                                placeholder="Enter issuing organization name"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Certificate Template *</label>
                            <select
                                name="templateId"
                                required
                                value={form.templateId}
                                onChange={handleChange}
                                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none transition"
                            >
                                <option value="">Select Template</option>
                                {templateOptions.map((t) => (
                                    <option key={t.id} value={t.id}>{t.label}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>

                {/* Signatures */}
                <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Authorized Signatures</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Primary Signature *</label>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => handleSignature(e, 0)}
                                required
                                className="w-full border border-gray-300 rounded-lg px-4 py-2.5"
                            />
                            <p className="text-xs text-gray-500 mt-1">Authorized signatory from issuing organization</p>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Additional Signatures</label>
                            <select
                                name="additionalSignatures"
                                value={form.additionalSignatures}
                                onChange={handleChange}
                                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none transition"
                            >
                                {[0, 1, 2, 3].map(num => (
                                    <option key={num} value={num}>
                                        {num === 0 ? 'No additional signatures' : `${num} additional signature${num > 1 ? 's' : ''}`}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Additional Signature Uploads */}
                    {form.additionalSignatures > 0 && (
                        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6">
                            {Array.from({ length: form.additionalSignatures }, (_, index) => (
                                <div key={index} className="bg-gray-50 p-3 rounded-lg">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Signature {index + 2} - {index === 0 ? 'Institute Head' : index === 1 ? 'Course Coordinator' : 'Additional Authority'}
                                    </label>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={(e) => handleSignature(e, index + 1)}
                                        className="w-full border border-gray-300 rounded-lg px-3 py-2"
                                    />
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Submit */}
                <button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition duration-200 shadow-sm hover:shadow-md"
                >
                    Generate Certificate
                </button>
            </form>
        </div>
    );
}
