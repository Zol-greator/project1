export const FirstStepCard = ({ personalInfo, handleOnChange, errors }) => {
  return (
    <div className="border-solid border-white border-[1px] p-[20px] rounded-2xl">
      <div className="mb-6">
        <h2 className="text-[15px] font-semibold text-white mb-3">
          Алхам 1 / 3 · Холбоо барих
        </h2>
        <div className="w-full h-1.5 bg-[#e5e7eb] rounded-full overflow-hidden">
          <div className="w-1/3 h-full bg-[#349e63] rounded-full" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className="block text-[13px] font-medium text-white mb-1.5">Нэр</p>
          <input
            className="w-full h-11 px-3.5 text-sm text-[#111827] placeholder-[#9ca3af] bg-white border border-green rounded-lg focus:outline-none focus:border-[#349e63]"
            placeholder="Бат"
            type="text"
            name="firstname"
            onChange={handleOnChange}
          />
          {errors.firstname && (
            <h1 className="text-red-500 text-xs">{errors.firstname}</h1>
          )}
        </div>

        <div>
          <p className="block text-[13px] font-medium text-white mb-1.5">
            Овог
          </p>
          <input
            className="w-full h-11 px-3.5 text-sm text-[#111827] placeholder-[#9ca3af] bg-white border border-green rounded-lg focus:outline-none focus:border-[#349e63]"
            placeholder="Дорж"
            type="text"
            name="lastName"
            onChange={handleOnChange}
          />
          {errors.lastName && (
            <h1 className="text-red-500 text-xs">{errors.lastName}</h1>
          )}
        </div>
      </div>

      <div className="mb-4">
        <p className="block text-[13px] font-medium text-white mb-1.5">Имэйл</p>
        <input
          className="w-full h-11 px-3.5 text-sm text-[#111827] placeholder-[#9ca3af] bg-white border border-green rounded-lg focus:outline-none focus:border-[#349e63]"
          placeholder="bat@gmail.com"
          type="email"
          name="email"
          onChange={handleOnChange}
        />
        {errors.email && (
          <h1
            className="text-red-500 text-xs
        "
          >
            {errors.email}
          </h1>
        )}
      </div>

      <div className="mb-6">
        <p className="block text-[13px] font-medium text-white mb-1.5">Утас</p>
        <input
          className="w-full h-11 px-3.5 text-sm text-[#111827] placeholder-[#9ca3af] bg-white border border-green rounded-lg focus:outline-none focus:border-[#349e63]"
          placeholder="99112233"
          type="number"
          name="phoneNumber"
          onChange={handleOnChange}
        />
        {errors.phoneNumber && (
          <h1 className="text-red-500 text-xs">{errors.phoneNumber}</h1>
        )}
      </div>
    </div>
  );
};
