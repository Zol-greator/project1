export const SecondStepCard = ({ personalInfo, handleOnChange }) => {
  return (
    <div className="border-solid border-white border-[1px] p-[20px] rounded-2xl">
      <div className="mb-6">
        <h2 className="text-[15px] font-semibold text-white mb-3">
          Алхам 2 / 3 · Таны тухай
        </h2>
        <div className="w-full h-1.5 bg-[#e5e7eb] rounded-full overflow-hidden">
          <div className="w-2/3 h-full bg-[#349e63] rounded-full" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-5">
        <div>
          <label className="block text-[13px] font-medium text-white mb-1.5">
            Нас
          </label>
          <input
            type="number"
            className="w-full h-11 px-3.5 text-sm text-[#111827] placeholder-[#9ca3af] bg-white border border-[#d1d5db] rounded-lg focus:outline-none focus:border-[#349e63]"
            placeholder="18"
            name="age"
            value={personalInfo?.age || ""}
            onChange={handleOnChange}
          />
        </div>

        <div>
          <label className="block text-[13px] font-medium text-white mb-1.5">
            Хот
          </label>
          <input
            type="text"
            className="w-full h-11 px-3.5 text-sm text-[#111827] placeholder-[#9ca3af] bg-white border border-[#d1d5db] rounded-lg focus:outline-none focus:border-[#349e63]"
            name="city"
            value={personalInfo?.city || ""}
            onChange={handleOnChange}
          />
        </div>
      </div>

      <div className="mb-7">
        <label className="block text-[13px] font-medium text-white mb-2">
          Зорилго
        </label>

        <div className="flex flex-col gap-2.5">
          <label className="w-full h-12 px-4 bg-white border border-[#d1d5db] hover:border-[#349e63] rounded-xl flex items-center gap-3 cursor-pointer transition-colors">
            <input
              type="radio"
              name="goal"
              value="💼 Програмист болох"
              checked={personalInfo?.goal === "💼 Програмист болох"}
              onChange={handleOnChange}
              className="w-4 h-4 accent-[#349e63] cursor-pointer"
            />
            <span className="text-sm text-[#1f2937]">💼 Програмист болох</span>
          </label>

          <label className="w-full h-12 px-4 bg-white border border-[#d1d5db] hover:border-[#349e63] rounded-xl flex items-center gap-3 cursor-pointer transition-colors">
            <input
              type="radio"
              name="goal"
              value="🚀 Өөрийн бизнес эхлүүлэх"
              checked={personalInfo?.goal === "🚀 Өөрийн бизнес эхлүүлэх"}
              onChange={handleOnChange}
              className="w-4 h-4 accent-[#349e63] cursor-pointer"
            />
            <span className="text-sm text-[#1f2937]">
              🚀 Өөрийн бизнес эхлүүлэх
            </span>
          </label>

          <label className="w-full h-12 px-4 bg-white border border-[#d1d5db] hover:border-[#349e63] rounded-xl flex items-center gap-3 cursor-pointer transition-colors">
            <input
              type="radio"
              name="goal"
              value="🎮 Сонирхлоороо"
              checked={personalInfo?.goal === "🎮 Сонирхлоороо"}
              onChange={handleOnChange}
              className="w-4 h-4 accent-[#349e63] cursor-pointer"
            />
            <span className="text-sm text-[#1f2937]">🎮 Сонирхлоороо</span>
          </label>
        </div>
      </div>
    </div>
  );
};
