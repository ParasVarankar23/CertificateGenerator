'use client';
import { useTheme } from "@/context/ThemeContext";
import { useState } from "react";
import GenerateResult from "./generateResult";

function ResultForm() {
    const [subjects, setSubjects] = useState([
        { courseCode: "", courseTitle: "", creditPoints: "", theory: "", internal: "" },
    ]);
    const [photo, setPhoto] = useState(null);
    const [remark, setRemark] = useState("");
    const [formData, setFormData] = useState({
        collegeName: "",
        studentName: "",
        motherName: "",
        examDate: "",
        seatNumber: "",
    });
    const [showResult, setShowResult] = useState(false);
    const { theme } = useTheme ? useTheme() : { theme: 'light' };

    const handleSubjectChange = (index, field, value) => {
        const newSubjects = [...subjects];
        newSubjects[index][field] = value;
        setSubjects(newSubjects);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const addSubject = () => {
        setSubjects([
            ...subjects,
            { courseCode: "", courseTitle: "", creditPoints: "", theory: "", internal: "" },
        ]);
    };

    const removeSubject = (index) => {
        const newSubjects = subjects.filter((_, i) => i !== index);
        setSubjects(newSubjects);
    };

    const handlePhotoChange = (e) => {
        const file = e.target.files[0];
        if (file) setPhoto(URL.createObjectURL(file));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setShowResult(true);
    };

    const handleBack = () => {
        setShowResult(false);
    };

    if (showResult) {
        return (
            <GenerateResult
                formData={formData}
                subjects={subjects}
                remark={remark}
                photo={photo}
                onBack={handleBack}
            />
        );
    }

    return (
        <div className={`min-h-screen flex flex-col items-center py-10 px-4 ${theme === 'dark' ? 'bg-[#18181b] text-gray-100' : 'bg-white text-gray-900'}`}>
            <h1 className="text-3xl font-bold mb-2">Result Entry Form</h1>
            <p className="mb-8 text-center">
                Enter student details, college info, and multiple subjects below
            </p>

            <form
                onSubmit={handleSubmit}
                className={`shadow-md rounded-2xl p-8 w-full max-w-5xl ${theme === 'dark' ? 'bg-[#23232a] border border-gray-700' : 'bg-white border border-gray-200'}`}
            >
                {/* Student Info Section */}
                <h2 className="text-xl font-semibold text-gray-800 mb-4">
                    Student Information
                </h2>

                <div className="grid md:grid-cols-3 gap-6 mb-6">
                    <div>
                        <label className="block text-gray-700 font-medium mb-2">
                            College Name *
                        </label>
                        <input
                            name="collegeName"
                            type="text"
                            placeholder="Enter college name"
                            value={formData.collegeName}
                            onChange={handleChange}
                            required
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block text-gray-700 font-medium mb-2">
                            Student Name *
                        </label>
                        <input
                            name="studentName"
                            type="text"
                            placeholder="Enter student name"
                            value={formData.studentName}
                            onChange={handleChange}
                            required
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block text-gray-700 font-medium mb-2">
                            Mother Name *
                        </label>
                        <input
                            name="motherName"
                            type="text"
                            placeholder="Enter mother name"
                            value={formData.motherName}
                            onChange={handleChange}
                            required
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500"
                        />
                    </div>
                </div>

                <div className="grid md:grid-cols-3 gap-6 mb-6">
                    <div>
                        <label className="block text-gray-700 font-medium mb-2">
                            Examination Date *
                        </label>
                        <input
                            name="examDate"
                            type="date"
                            value={formData.examDate}
                            onChange={handleChange}
                            required
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block text-gray-700 font-medium mb-2">
                            Seat Number *
                        </label>
                        <input
                            name="seatNumber"
                            type="text"
                            placeholder="Enter seat number"
                            value={formData.seatNumber}
                            onChange={handleChange}
                            required
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block text-gray-700 font-medium mb-2">
                            Upload Photo *
                        </label>
                        <input
                            type="file"
                            accept="image/*"
                            onChange={handlePhotoChange}
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 cursor-pointer"
                        />
                    </div>
                </div>

                {photo && (
                    <div className="flex justify-center mb-6">
                        <img
                            src={photo}
                            alt="Student"
                            className="w-28 h-28 rounded-lg border border-gray-300 object-cover shadow-sm"
                        />
                    </div>
                )}

                {/* Subjects Section */}
                <h2 className="text-xl font-semibold text-gray-800 mb-4">
                    Subject Details
                </h2>

                {subjects.map((subject, index) => (
                    <div
                        key={index}
                        className="grid md:grid-cols-5 gap-4 items-end mb-4 bg-gray-50 p-4 rounded-lg"
                    >
                        <div>
                            <label className="block text-gray-700 font-medium mb-2">
                                Course Code *
                            </label>
                            <input
                                type="text"
                                placeholder="e.g., CS101"
                                value={subject.courseCode}
                                onChange={(e) =>
                                    handleSubjectChange(index, "courseCode", e.target.value)
                                }
                                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-gray-700 font-medium mb-2">
                                Course Title *
                            </label>
                            <input
                                type="text"
                                placeholder="e.g., Data Structures"
                                value={subject.courseTitle}
                                onChange={(e) =>
                                    handleSubjectChange(index, "courseTitle", e.target.value)
                                }
                                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-gray-700 font-medium mb-2">
                                Credit Points *
                            </label>
                            <input
                                type="number"
                                placeholder="e.g., 4"
                                value={subject.creditPoints}
                                onChange={(e) =>
                                    handleSubjectChange(index, "creditPoints", e.target.value)
                                }
                                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-gray-700 font-medium mb-2">
                                Theory Marks *
                            </label>
                            <input
                                type="number"
                                placeholder="e.g., 70"
                                value={subject.theory}
                                onChange={(e) =>
                                    handleSubjectChange(index, "theory", e.target.value)
                                }
                                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500"
                                required
                            />
                        </div>

                        <div className="flex gap-2">
                            <div className="flex-1">
                                <label className="block text-gray-700 font-medium mb-2">
                                    Internal Marks *
                                </label>
                                <input
                                    type="number"
                                    placeholder="e.g., 30"
                                    value={subject.internal}
                                    onChange={(e) =>
                                        handleSubjectChange(index, "internal", e.target.value)
                                    }
                                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500"
                                    required
                                />
                            </div>

                            {subjects.length > 1 && (
                                <button
                                    type="button"
                                    onClick={() => removeSubject(index)}
                                    className="text-red-500 hover:text-red-700 font-bold text-xl mt-6"
                                >
                                    ✕
                                </button>
                            )}
                        </div>
                    </div>
                ))}

                {/* Add Subject Button */}
                <div className="flex justify-end mb-6">
                    <button
                        type="button"
                        onClick={addSubject}
                        className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-all"
                    >
                        + Add Another Subject
                    </button>
                </div>

                {/* Remark Dropdown */}
                <div className="mb-6">
                    <label className="block text-gray-700 font-medium mb-2">Remark *</label>
                    <select
                        value={remark}
                        onChange={(e) => setRemark(e.target.value)}
                        required
                        className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500"
                    >
                        <option value="">Select Remark</option>
                        <option value="Successful">Successful</option>
                        <option value="Unsuccessful">Unsuccessful</option>
                    </select>
                </div>

                {/* Submit Button */}
                <div className="text-center">
                    <button
                        type="submit"
                        className="bg-blue-600 text-white px-8 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-all"
                    >
                        Submit Result
                    </button>
                </div>
            </form>
        </div>
    );
}

export default ResultForm;
