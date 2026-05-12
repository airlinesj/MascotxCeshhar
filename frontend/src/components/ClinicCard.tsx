import { motion } from 'framer-motion';

interface ClinicCardProps {
  clinic: any;
  distance?: number;
  covertMode?: boolean;
}

export const ClinicCard = ({ clinic, distance, covertMode = false }: ClinicCardProps) => {
  return (
    <motion.div
      className="p-4 bg-white border border-gray-200 rounded-lg hover:shadow-lg transition-shadow"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="flex justify-between items-start mb-3">
        <div>
          <h4 className="font-bold text-gray-900">{clinic.name}</h4>
          <div className="flex flex-wrap gap-1 mt-1">
            {clinic.type?.map((t: string, idx: number) => (
              <span
                key={idx}
                className={`text-xs px-2 py-1 rounded-full font-semibold ${
                  t === 'hiv-testing'
                    ? 'bg-red-100 text-red-700'
                    : t === 'contraception'
                    ? 'bg-pink-100 text-pink-700'
                    : 'bg-blue-100 text-blue-700'
                }`}
              >
                {covertMode
                  ? t === 'hiv-testing'
                    ? 'Wellness'
                    : 'Health'
                  : t}
              </span>
            ))}
          </div>
        </div>
        {distance && (
          <div className="text-right">
            <p className="text-sm font-bold text-safevoice-primary">
              {(distance / 1000).toFixed(1)} km
            </p>
          </div>
        )}
      </div>

      {/* Rating */}
      {clinic.rating && (
        <div className="flex items-center gap-1 mb-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <span key={i} className={i < clinic.rating ? '⭐' : '☆'} />
          ))}
          <span className="text-xs text-gray-600">({clinic.reviewCount || 0})</span>
        </div>
      )}

      {/* Details */}
      <div className="space-y-2 text-sm mb-3">
        {clinic.address && (
          <div className="flex gap-2 items-start">
            <span className="text-lg">📍</span>
            <p className="text-gray-600">{clinic.address.street}</p>
          </div>
        )}

        {clinic.phone && (
          <div className="flex gap-2 items-center">
            <span className="text-lg">📞</span>
            <a href={`tel:${clinic.phone}`} className="text-safevoice-secondary hover:underline">
              {clinic.phone}
            </a>
          </div>
        )}

        {clinic.hours && (
          <div className="flex gap-2 items-start">
            <span className="text-lg">🕐</span>
            <p className="text-gray-600">Open 9 AM - 6 PM (check hours)</p>
          </div>
        )}
      </div>

      {/* Features */}
      <div className="flex flex-wrap gap-2 mb-3">
        {clinic.freeServices && (
          <span className="flex items-center gap-1 text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-semibold">
            ✅ Free Services
          </span>
        )}
        {clinic.walkInAvailable && (
          <span className="flex items-center gap-1 text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full font-semibold">
            ✅ Walk-In
          </span>
        )}
      </div>

      <button className="w-full px-4 py-2 bg-gradient-to-r from-safevoice-primary to-safevoice-secondary text-white rounded-lg font-semibold hover:shadow-lg transition-shadow text-sm">
        Get Directions
      </button>
    </motion.div>
  );
};
