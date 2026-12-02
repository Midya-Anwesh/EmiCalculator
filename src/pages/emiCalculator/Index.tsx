import { useForm } from "react-hook-form";
import type { EmiParams } from "../../types/emiParams";
import { yupResolver } from "@hookform/resolvers/yup/src/yup.js";
import { emiValidationSchema } from "../../validation/emiParamSchema";
import AppInput from "../../components/common/AppInput";
import { useState } from "react";
import { formatCurrency } from "../../utils/format";
import { roundToDecimals } from "../../utils/math";

function Index() {
  const [monthlyEmi, setMonthlyEmi] = useState<undefined | number>(undefined);
  const [totalInterest, setTotalInterest] = useState<undefined | number>(
    undefined,
  );

  const { control, handleSubmit } = useForm<EmiParams>({
    resolver: yupResolver(emiValidationSchema),
  });

  const submitHandler = (emiParams: EmiParams) => {
    const roi = emiParams.rateOfInterest / 1200;
    const months =
      (emiParams.tenureYear ?? 0) * 12 + (emiParams.tenureMonths ?? 0);

    const compoundInterestFactor = (1 + roi) ** months;
    const monthlyEmi =
      (emiParams.loanAmount * roi * compoundInterestFactor) /
      (compoundInterestFactor - 1);
    const totalInterest = monthlyEmi * months - emiParams.loanAmount;

    setTotalInterest(totalInterest);
    setMonthlyEmi(monthlyEmi);
  };

  return (
    <div className="app-card">
      {/* Header */}
      <div className="flex flex-col gap-1">
        <h1 className="text-xl sm:text-2xl font-semibold text-neutral-900">
          Loan EMI Calculator
        </h1>
        <p className="text-xs sm:text-sm text-neutral-500">
          Enter your loan amount, interest rate, and tenure.
        </p>
      </div>

      <div className="flex flex-col gap-4">
        <AppInput
          control={control}
          name="loanAmount"
          fieldType="number"
          label="Loan Amount"
          id="loanAmount"
        />

        <AppInput
          control={control}
          name="rateOfInterest"
          fieldType="number"
          label="Rate of Interest"
          id="rateOfInterest"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <AppInput
            control={control}
            name="tenureYear"
            fieldType="number"
            label="Tenure (Years)"
            id="tenureYear"
          />

          <AppInput
            control={control}
            name="tenureMonths"
            fieldType="number"
            label="Tenure (months)"
            id="tenureMonths"
          />
        </div>
      </div>

      <button onClick={handleSubmit(submitHandler)} className="app-button">
        {" "}
        {`Get Emi`}{" "}
      </button>

      {monthlyEmi && totalInterest && (
        <div className="w-full flex justify-center">
          <div className="emi-summary">
            <div className="flex flex-col gap-1">
              <span className="text-xs text-neutral-500">Monthly EMI</span>
              <span className="text-lg sm:text-xl font-semibold text-neutral-900">
                {formatCurrency(roundToDecimals(monthlyEmi))}
              </span>
            </div>

            <div className="flex flex-col gap-1">
              <span className="text-xs text-neutral-500">Total Interest</span>
              <span className="text-lg sm:text-xl font-semibold text-neutral-900">
                {formatCurrency(roundToDecimals(totalInterest))}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Index;
