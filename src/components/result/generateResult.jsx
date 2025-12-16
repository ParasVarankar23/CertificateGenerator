"use client";
import jsPDF from "jspdf";
import "jspdf-autotable";
import { useTheme } from "@/context/ThemeContext";

export default function GenerateResult({ formData, subjects, remark, photo, onBack }) {
    const { theme } = useTheme();
    const themeClasses = {
        dark: {
            bg: "bg-[#18181b] text-gray-100",
            card: "bg-[#23232a] text-gray-100 border-gray-700",
            border: "border-gray-700",
            table: "bg-[#23232a] text-gray-100 border-gray-700",
        },
        light: {
            bg: "bg-white text-gray-900",
            card: "bg-gray-50 text-gray-900 border-gray-200",
            border: "border-gray-200",
            table: "bg-white text-gray-900 border-gray-200",
        },
    };
    const currentTheme = themeClasses[theme] || themeClasses.light;

    // 🔹 Grade calculation based on marks
    const getGrade = (total) => {
        if (total >= 90) return { grade: "O", gradePoint: 10 };
        if (total >= 80) return { grade: "A+", gradePoint: 9 };
        if (total >= 70) return { grade: "A", gradePoint: 8 };
        if (total >= 60) return { grade: "B", gradePoint: 7 };
        if (total >= 50) return { grade: "C", gradePoint: 6 };
        if (total >= 40) return { grade: "D", gradePoint: 5 };
        return { grade: "F", gradePoint: 0 };
    };

    // 🔹 Calculate SGPA and totals
    const results = subjects.map((s) => {
        const theory = Number(s.theory || 0);
        const internal = Number(s.internal || 0);
        const credit = Number(s.creditPoints || 0);
        const total = theory + internal;
        const { grade, gradePoint } = getGrade(total);
        const creditPoints = credit * gradePoint;
        return { ...s, total, grade, gradePoint, creditPoints };
    });

    const totalCredits = results.reduce((acc, s) => acc + s.creditPoints / s.gradePoint || 0, 0);
    const totalCreditPoints = results.reduce((acc, s) => acc + s.creditPoints, 0);
    const totalMarks = results.reduce((acc, s) => acc + s.total, 0);

    const sgpa = totalCredits ? (totalCreditPoints / totalCredits).toFixed(2) : 0;

    const getOverallGrade = (sgpa) => {
        if (sgpa >= 9) return "O";
        if (sgpa >= 8) return "A+";
        if (sgpa >= 7) return "A";
        if (sgpa >= 6) return "B";
        if (sgpa >= 5) return "C";
        if (sgpa >= 4) return "D";
        return "F";
    };

    const overallGrade = getOverallGrade(sgpa);

    // 🔹 Download as PDF
    const downloadPDF = () => {
        const doc = new jsPDF();
        doc.setFontSize(14);
        doc.text(formData.collegeName || "College Name", 14, 20);
        doc.setFontSize(12);
        doc.text("Examination Result", 14, 28);
        doc.text(`Name: ${formData.studentName}`, 14, 38);
        doc.text(`Mother's Name: ${formData.motherName}`, 14, 46);
        doc.text(`Exam Date: ${formData.examDate}`, 14, 54);
        doc.text(`Seat Number: ${formData.seatNumber}`, 14, 62);
        doc.text(`Remark: ${remark}`, 14, 70);

        const tableData = results.map((s) => [
            s.courseCode,
            s.courseTitle,
            s.creditPoints / s.gradePoint || s.creditPoints,
            s.theory,
            s.internal,
            s.total,
            s.grade,
            s.gradePoint,
            s.creditPoints,
        ]);

        doc.autoTable({
            startY: 80,
            head: [
                [
                    "Course Code",
                    "Course Title",
                    "Credit",
                    "Theory",
                    "Internal",
                    "Total",
                    "Grade",
                    "Grade Point",
                    "Credit Points",
                ],
            ],
            body: tableData,
        });

        const finalY = doc.lastAutoTable.finalY + 10;
        doc.text(`Total Marks: ${totalMarks}`, 14, finalY);
        doc.text(`Total Credits: ${totalCredits}`, 14, finalY + 8);
        doc.text(`Total Credit Points: ${totalCreditPoints}`, 14, finalY + 16);
        doc.text(`SGPA: ${sgpa}`, 14, finalY + 24);
        doc.text(`Overall Grade: ${overallGrade}`, 80, finalY + 24);

        doc.save(`${formData.studentName}_Result.pdf`);
    };

    return (
        <div className={`min-h-screen py-10 px-4 ${currentTheme.bg}`}>
            <div className={`max-w-5xl mx-auto rounded-2xl shadow-lg p-8 border ${currentTheme.card}`}>
                <div className="flex justify-between items-center">
                        <div>
                            <h1 className="text-2xl font-bold">{formData.collegeName}</h1>
                            <div className="text-sm text-gray-600">Examination Result</div>
                        </div>
                        {photo && <img src={photo} alt="Student" className="w-30 h-40 rounded-lg object-cover" />}
                </div>

                {/* Student Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
                    <p><strong>Student Name:</strong> {formData.studentName}</p>
                    <p><strong>Mother Name:</strong> {formData.motherName}</p>
                    <p><strong>Exam Date:</strong> {formData.examDate}</p>
                    <p><strong>Seat Number:</strong> {formData.seatNumber}</p>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className={`min-w-full border text-sm ${currentTheme.table}`}>
                        <thead className="bg-gray-100 font-semibold">
                            <tr>
                                <th className="border px-2 py-1">Course Code</th>
                                <th className="border px-2 py-1">Course Title</th>
                                <th className="border px-2 py-1">Credit</th>
                                <th className="border px-2 py-1">Theory</th>
                                <th className="border px-2 py-1">Internal</th>
                                <th className="border px-2 py-1">Total</th>
                                <th className="border px-2 py-1">Grade</th>
                                <th className="border px-2 py-1">Grade Points</th>
                                <th className="border px-2 py-1">Credit Points</th>
                            </tr>
                        </thead>
                        <tbody>
                            {results.map((s, i) => (
                                <tr key={i} className="text-center">
                                    <td className="border px-2 py-1">{s.courseCode}</td>
                                    <td className="border px-2 py-1">{s.courseTitle}</td>
                                    <td className="border px-2 py-1">{s.creditPoints / s.gradePoint || s.creditPoints}</td>
                                    <td className="border px-2 py-1">{s.theory}</td>
                                    <td className="border px-2 py-1">{s.internal}</td>
                                    <td className="border px-2 py-1">{s.total}</td>
                                    <td className="border px-2 py-1">{s.grade}</td>
                                    <td className="border px-2 py-1">{s.gradePoint}</td>
                                    <td className="border px-2 py-1">{s.creditPoints}</td>
                                </tr>
                            ))}
                        </tbody>
                        <tfoot>
                            <tr className="font-semibold bg-gray-100">
                                <td colSpan={2} className="border px-2 py-1 text-right">Total</td>
                                <td className="border px-2 py-1">{totalCredits}</td>
                                <td colSpan={2}></td>
                                <td className="border px-2 py-1">{totalMarks}</td>
                                <td colSpan={2}></td>
                                <td className="border px-2 py-1">{totalCreditPoints}</td>
                            </tr>
                        </tfoot>
                    </table>
                </div>

                {/* Summary */}
                <div className="mt-6 text-lg">
                    <p><strong>SGPA:</strong> {sgpa}</p>
                    <p><strong>Overall Grade:</strong> {overallGrade}</p>
                    <p><strong>Remark:</strong> {remark}</p>
                </div>

                {/* Buttons */}
                <div className="flex justify-between items-center mt-8">
                    <button
                        onClick={onBack}
                        className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-all"
                    >
                        ← Edit Details
                    </button>
                    <button
                        onClick={downloadPDF}
                        className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-all"
                    >
                        Download PDF
                    </button>
                </div>
            </div>
        </div>
    );
}
