// Standardized template files (template1..template16)
import Template1 from "./templates/template1";
import Template10 from "./templates/template10";
import Template11 from "./templates/template11";
import Template12 from "./templates/template12";
import Template13 from "./templates/template13";
import Template14 from "./templates/template14";
import Template15 from "./templates/template15";
import Template16 from "./templates/template16";
import Template2 from "./templates/template2";
import Template3 from "./templates/template3";
import Template4 from "./templates/template4";
import Template5 from "./templates/template5";
import Template6 from "./templates/template6";
import Template7 from "./templates/template7";
import Template8 from "./templates/template8";
import Template9 from "./templates/template9";

export default function CertificatePreview({ certificateData }) {
    if (!certificateData) return null;

    // Legacy company/template mapping mapped to the new template files for backward compatibility
    const templatesMap = {
        CSRBOX: { Professional: Template3, Modern: Template4 },
        Google: { Corporate: Template7, Design: Template8 },
        InternsElite: { Standard: Template9, Elegant: Template10 },
        Pillai: { Classic: Template13, Heritage: Template14 },
        Microsoft: { Technical: Template12, Professional: Template11 },
        AWS: { Cloud: Template1, Modern: Template2 },
        SkillIndia: { National: Template15, Standard: Template16 },
        Custom: { Basic: Template6, Artistic: Template5 }
    };

    const templateIdMap = {
        template1: Template1,
        template2: Template2,
        template3: Template3,
        template4: Template4,
        template5: Template5,
        template6: Template6,
        template7: Template7,
        template8: Template8,
        template9: Template9,
        template10: Template10,
        template11: Template11,
        template12: Template12,
        template13: Template13,
        template14: Template14,
        template15: Template15,
        template16: Template16
    };

    // If a templateId is provided (new flow), prefer that component. Otherwise, fall back to the older company/template mapping.
    const company = certificateData.company || 'CSRBOX';
    const templateName = certificateData.template || Object.keys(templatesMap[company] || {})[0];

    let TemplateComponent = null;
    if (certificateData.templateId && templateIdMap[certificateData.templateId]) {
        TemplateComponent = templateIdMap[certificateData.templateId];
    } else {
        TemplateComponent = (templatesMap[company] && templatesMap[company][templateName]) || CsrProfessional;
    }

    return (
        <div className="min-h-screen bg-gray-100 py-8 px-4 print:py-0 print:px-0">
            <div className="max-w-5xl mx-auto">
                <TemplateComponent certificateData={certificateData} />

                {/* Download Button */}
                <div className="text-center mt-6 print:hidden">
                    <button
                        onClick={() => window.print()}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold shadow hover:shadow-md transition-all"
                    >
                        Download / Print Certificate
                    </button>
                </div>
            </div>
        </div>
    );
}