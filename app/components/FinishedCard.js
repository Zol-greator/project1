export const FinishedCard = ({ personalInfo, onReset }) => {
  return (
    <div className="border-solid border-white border-[1px] p-[28px] rounded-2xl text-center">
      <div className="text-4xl mb-4">🎉</div>

      <h2 className="text-xl font-bold text-white mb-6">
        Баярлалаа, {personalInfo.firstname}!
      </h2>

      <button
        type="button"
        onClick={onReset}
        className="h-10 px-5 bg-white text-[#111827] hover:bg-[#349e63] hover:text-white text-sm font-medium rounded-lg inline-flex items-center justify-center cursor-pointer transition-colors"
      >
        Дахин бөглөх
      </button>
    </div>
  );
};
