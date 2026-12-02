import * as yup from "yup";
import type { EmiParams } from "../types/emiParams";
import {
  LOAN_AMOUNT,
  RATE_OF_INTEREST,
  TENURE_MONTHS,
  TENURE_YEARS,
} from "../constants/limits";
import {
  emptyMsg,
  maxErrorMsg,
  minErrorMsg,
  typeErrorMsg,
} from "../constants/messages";

const emptyToUndefined = (value: unknown, originalValue: unknown) =>
  originalValue === "" || originalValue == null ? undefined : value;

export const emiValidationSchema: yup.ObjectSchema<EmiParams> = yup
  .object({
    loanAmount: yup
      .number()
      .transform(emptyToUndefined)
      .typeError(typeErrorMsg("number", "Loan Amount"))
      .required(emptyMsg("Loan Amount"))
      .min(LOAN_AMOUNT.min, minErrorMsg(LOAN_AMOUNT.min, "Loan Amount"))
      .max(LOAN_AMOUNT.max, maxErrorMsg(LOAN_AMOUNT.max, "Loan Amount")),

    rateOfInterest: yup
      .number()
      .transform(emptyToUndefined)
      .typeError(typeErrorMsg("number", "Rate of Interest"))
      .required(emptyMsg("Rate of Interest"))
      .min(
        RATE_OF_INTEREST.min,
        minErrorMsg(RATE_OF_INTEREST.min, "Rate of Interest"),
      )
      .max(
        RATE_OF_INTEREST.max,
        maxErrorMsg(RATE_OF_INTEREST.max, "Rate of Interest"),
      ),

    tenureYear: yup
      .number()
      .transform(emptyToUndefined)
      .typeError(typeErrorMsg("number", "Tenure Years"))
      .integer(typeErrorMsg("integer", "Tenure Years"))
      .min(TENURE_YEARS.min, minErrorMsg(TENURE_YEARS.min, "Tenure Years"))
      .max(TENURE_YEARS.max, maxErrorMsg(TENURE_YEARS.max, "Tenure Years"))
      .optional(),

    tenureMonths: yup
      .number()
      .transform(emptyToUndefined)
      .typeError(typeErrorMsg("number", "Tenure Months"))
      .integer(typeErrorMsg("integer", "Tenure Months"))
      .min(TENURE_MONTHS.min, minErrorMsg(TENURE_MONTHS.min, "Tenure Months"))
      .max(TENURE_MONTHS.max, maxErrorMsg(TENURE_MONTHS.max, "Tenure Months"))
      .optional(),
  })
  .test(
    "at-least-one-tenure",
    emptyMsg("Either Tenure Years or Tenure Months"),
    function (value) {
      const hasYear =
        value?.tenureYear !== undefined && !Number.isNaN(value.tenureYear);
      const hasMonths =
        value?.tenureMonths !== undefined && !Number.isNaN(value.tenureMonths);

      if (hasYear || hasMonths) {
        return true;
      }

      // Attaches the single error to 'tenureYear' (or omit `path` to put it on the root object)
      return this.createError({
        path: "tenureYear",
        message: emptyMsg("Either Tenure Years or Tenure Months"),
      });
    },
  );
