import type { HTMLInputTypeAttribute } from "react";
import {
  Controller,
  type Control,
  type FieldValues,
  type Path,
} from "react-hook-form";

export interface AppInputProps<T extends FieldValues> {
  control: Control<T>;
  fieldType?: HTMLInputTypeAttribute;
  label: string;
  placeholder?: string;
  id: string;
  name: Path<T>;
}

function AppInput<T extends FieldValues>({
  control,
  fieldType = "text",
  label,
  placeholder,
  id,
  name,
}: AppInputProps<T>) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="input-label">
        {label}
      </label>
      <Controller
        control={control}
        name={name as Path<T>}
        render={({ field: { value, onChange }, fieldState: { error } }) => {
          const renderInput = () => {
            switch (fieldType) {
              case "number":
                return (
                  <input
                    type="number"
                    id={id}
                    value={value}
                    onChange={onChange}
                    className={`app-input no-spinner ${error ? `invalid-input` : ``}`}
                    placeholder={placeholder}
                  />
                );

              default:
                return <>{`Input for the given type not developed`}</>;
            }
          };

          return (
            <>
              {renderInput()}
              {error ? (
                <span className="error-text"> {error.message} </span>
              ) : (
                <></>
              )}
            </>
          );
        }}
      />
    </div>
  );
}

export default AppInput;
