"use client";

export default function ThirdStepCard({ personalInfo, onGoToStep }) {
  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-solid border-[#349e63] bg-white p-4 text-black">
        <p className="text-base font-semibold">
          {personalInfo.firstname} {personalInfo.lastName}
        </p>
        <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
          {personalInfo.email && <span>✉️ {personalInfo.email}</span>}
          {personalInfo.phoneNumber && (
            <span>📞 {personalInfo.phoneNumber}</span>
          )}
        </div>
        {onGoToStep && (
          <button
            type="button"
            onClick={() => onGoToStep(1)}
            className="mt-2.5 text-xs font-medium text-[#349e63] hover:underline cursor-pointer"
          >
            Засах
          </button>
        )}
      </div>

      <div className="rounded-2xl border border-solid border-[#349e63] bg-white p-4 text-black">
        {personalInfo.goal && (
          <p className="text-base font-semibold">{personalInfo.goal}</p>
        )}
        <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
          {personalInfo.age && <span>🎂 {personalInfo.age} нас</span>}
          {personalInfo.city && <span>📍 {personalInfo.city}</span>}
        </div>
        {onGoToStep && (
          <button
            type="button"
            onClick={() => onGoToStep(2)}
            className="mt-2.5 text-xs font-medium text-[#349e63] hover:underline cursor-pointer"
          >
            Засах
          </button>
        )}
      </div>
    </div>
  );
}
