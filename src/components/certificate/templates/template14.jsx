export default function PillaiHeritage({ certificateData }) {
    if (!certificateData) return null;

    const issued = new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' });

    return (
        <div className="bg-gradient-to-br from-yellow-50 to-white p-8 rounded-xl border drop-shadow-sm">
            <div className="text-center mb-4">
                <h2 className="text-xl font-bold text-amber-700">Pillai Heritage</h2>
                <div className="mt-2 text-2xl font-semibold">{certificateData.studentName}</div>
            </div>

            <div className="text-center py-4">
                <div className="text-gray-700">For successfully completing</div>
                <div className="mt-2 font-bold">{certificateData.courseName}</div>
                <div className="text-sm text-gray-500 mt-2">Issued: {issued}</div>
            </div>
        </div>
    );
}

