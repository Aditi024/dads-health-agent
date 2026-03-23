import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTriangleExclamation } from "@fortawesome/free-solid-svg-icons";

export default function Disclaimer() {
  return (
    <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 mt-6">
      <p className="text-sm font-semibold text-amber-800 leading-relaxed flex items-start gap-2">
        <FontAwesomeIcon icon={faTriangleExclamation} className="w-4 h-4 mt-0.5 shrink-0" />
        <span>
          <strong>Disclaimer:</strong> This app is for educational and habit-support purposes only. It is not medical advice.
          Always consult your doctor before making any changes to your medicines or treatment plan.
        </span>
      </p>
    </div>
  );
}
