"use client";

import { useState } from "react";
import { FormCon } from "./components/FormCon";
import { FinishedCard } from "./components/FinishedCard";

const INITIAL_INFO = {
  firstname: "",
  lastName: "",
  email: "",
  phoneNumber: "",
  age: "",
  city: "",
  goal: "",
};
const validate = (step, personalInfo) => {
  const error = {};
  if (step === 1) {
    if (!personalInfo.firstname.trim()) error.firstname = "Нэрээ зөв бичнэ үү";
    if (!personalInfo.lastName.trim()) error.lastName = "Овгоо бүтэн бичнэ үү";
    if (!personalInfo.email.includes("@")) error.email = "Заавал @ бичнэ үү";
    if (personalInfo.phoneNumber.length !== 8)
      error.phoneNumber = "Утасны дугаар заавал 8-н оронтой байх ёстой";
  }
  return error;
};

export default function Page() {
  const [step, setStep] = useState(1);
  const [personalInfo, setPersonalInfo] = useState(INITIAL_INFO);
  const [isFinished, setIsFinished] = useState(false);
  const [errors, setErrors] = useState({});

  const handleOnChange = (event) => {
    const { value, name } = event.target;
    setPersonalInfo((prev) => ({
      ...prev,
      [name]: value,
    }));
    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const handleBack = () => {
    setStep((prev) => (prev > 1 ? prev - 1 : 1));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const newErrors = validate(step, personalInfo);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    if (step < 3) {
      setStep((prev) => prev + 1);
    } else {
      setIsFinished(true);
    }
  };

  return (
    <main className="mx-auto max-w-md px-4 py-8">
      <h1 className="text-2xl font-bold">🎄 Pinecone-д бүртгүүлэх</h1>
      <p className="mt-1 text-sm text-slate-300">3 алхам - 2 минут</p>

      <form onSubmit={handleSubmit} className="mt-[50px]">
        {isFinished === false ? (
          <>
            <FormCon
              step={step}
              personalInfo={personalInfo}
              handleOnChange={handleOnChange}
              onGoToStep={(targetStep) => setStep(targetStep)}
              errors={errors}
            />

            {step === 1 && (
              <div className="flex justify-end pt-[10px]">
                <button
                  type="submit"
                  className="h-10 px-5 bg-[#349e63] hover:bg-white hover:text-black text-white text-sm font-medium rounded-lg inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  <span>Дараах</span>
                  <span>→</span>
                </button>
              </div>
            )}

            {step > 1 && (
              <div className="flex items-center justify-between pt-[10px]">
                <button
                  type="button"
                  onClick={handleBack}
                  className="h-10 px-3 text-sm font-medium text-white hover:text-[#111827] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  <span>←</span>
                  <span>Буцах</span>
                </button>

                <button
                  type="submit"
                  className="h-10 px-5 bg-[#349e63] hover:bg-white hover:text-black text-white text-sm font-medium rounded-lg inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  <span>{step === 3 ? "Дуусгах" : "Дараах"}</span>
                  <span>→</span>
                </button>
              </div>
            )}
          </>
        ) : (
          <FinishedCard personalInfo={personalInfo} />
        )}
      </form>
    </main>
  );
}
