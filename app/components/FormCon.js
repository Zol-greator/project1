import { FirstStepCard } from "./FirstStepCard";
import { SecondStepCard } from "./SecondStepCard";
import ThirdStepCard from "./ThirdStepCard";

export const FormCon = ({ step, personalInfo, handleOnChange, onGoToStep }) => {
  return (
    <div>
      {step === 1 && (
        <FirstStepCard
          personalInfo={personalInfo}
          handleOnChange={handleOnChange}
        />
      )}
      {step === 2 && (
        <SecondStepCard
          personalInfo={personalInfo}
          handleOnChange={handleOnChange}
        />
      )}
      {step === 3 && (
        <ThirdStepCard personalInfo={personalInfo} onGoToStep={onGoToStep} />
      )}
    </div>
  );
};
