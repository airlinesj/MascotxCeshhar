import { motion } from 'framer-motion';

interface PrescriptionConfirmProps {
  medications: string[];
  dosages: string[];
  confidence: number;
  needsReview: boolean;
  onConfirm: () => void;
  onEdit: () => void;
  isProcessing?: boolean;
}

export const PrescriptionConfirmCard = ({
  medications,
  dosages,
  confidence,
  needsReview,
  onConfirm,
  onEdit,
  isProcessing = false
}) => {
  return (
    <motion.div
      className="p-6 bg-white border-2 border-safevoice-primary rounded-xl shadow-lg"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <div className="flex items-start gap-3 mb-4">
        <span className="text-2xl mt-1">💊</span>
        <div>
          <h3 className="font-bold text-lg text-gray-900">Prescription Extracted</h3>
          <p className="text-sm text-gray-600">Review and confirm your medication details</p>
        </div>
      </div>

      {/* Extracted Data */}
      <div className="space-y-3 mb-4 p-4 bg-safevoice-light rounded-lg">
        <div>
          <p className="text-xs font-semibold text-gray-700 uppercase tracking-wide mb-1">
            Medications
          </p>
          <div className="flex flex-wrap gap-2">
            {medications.map((med, idx) => (
              <span
                key={idx}
                className="px-3 py-1 bg-white border border-safevoice-primary text-safevoice-primary rounded-full text-sm font-medium"
              >
                {med}
              </span>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold text-gray-700 uppercase tracking-wide mb-1">
            Dosages
          </p>
          <p className="text-sm text-gray-800 font-mono">{dosages.join(' | ')}</p>
        </div>

        <div>
          <p className="text-xs font-semibold text-gray-700 uppercase tracking-wide mb-1">
            Confidence
          </p>
          <div className="flex items-center gap-2">
            <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all ${
                  confidence > 0.8
                    ? 'bg-safevoice-primary'
                    : confidence > 0.6
                    ? 'bg-safevoice-accent'
                    : 'bg-red-500'
                }`}
                style={{ width: `${confidence * 100}%` }}
              />
            </div>
            <span className="text-sm font-bold text-gray-700">{Math.round(confidence * 100)}%</span>
          </div>
        </div>
      </div>

      {/* Warning if needs review */}
      {needsReview && (
        <div className="flex gap-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg mb-4">
          <span className="text-xl flex-shrink-0 mt-0.5">⚠️</span>
          <div>
            <p className="text-sm font-semibold text-yellow-800">Manual Review Recommended</p>
            <p className="text-xs text-yellow-700">Please verify the extracted information is correct</p>
          </div>
        </div>
      )}

      {/* Success indicator if high confidence */}
      {!needsReview && (
        <div className="flex gap-3 p-3 bg-green-50 border border-green-200 rounded-lg mb-4">
          <span className="text-xl flex-shrink-0 mt-0.5">✅</span>
          <p className="text-sm font-semibold text-green-800">High confidence extraction</p>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-3">
        <button
          onClick={onEdit}
          disabled={isProcessing}
          className="flex-1 px-4 py-2 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors disabled:opacity-50"
        >
          Edit
        </button>
        <button
          onClick={onConfirm}
          disabled={isProcessing}
          className="flex-1 px-4 py-2 bg-gradient-to-r from-safevoice-primary to-safevoice-secondary text-white rounded-lg font-semibold hover:shadow-lg transition-all disabled:opacity-50"
        >
          {isProcessing ? 'Confirming...' : 'Confirm'}
        </button>
      </div>
    </motion.div>
  );
};
