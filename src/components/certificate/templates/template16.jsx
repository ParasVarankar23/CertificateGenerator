export default function SkillIndiaStandard({ certificateData }) {
    if (!certificateData) return null;

    const issued = new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' });

    return (
        <div className="bg-white p-6 rounded-md border-t-4 border-green-500">
            <div className="text-center">
                <h2 className="text-lg font-semibold">SkillIndia Certificate</h2>
                <div className="mt-2 font-bold text-xl">{certificateData.studentName}</div>
                <div className="text-sm text-gray-500 mt-1">Issued: {issued}</div>
            </div>
        </div>
    );
}

