"use client";

import SuccessIcon from "@/icons/check.svg";

import { cn } from "@/utils/ui";

import { InputHTMLAttributes, TextareaHTMLAttributes, forwardRef } from "react";

interface BaseInputProps {
  as?: "input" | "text-area";
  error?: string;
  isValid?: boolean;
  className?: string;
}

type InputProps = InputHTMLAttributes<HTMLInputElement> &
  BaseInputProps & {
    as?: "input";
  };

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> &
  BaseInputProps & {
    as: "text-area";
  };

type PolymorphicInputProps = InputProps | TextareaProps;

export const Input = forwardRef<
  HTMLInputElement | HTMLTextAreaElement,
  PolymorphicInputProps
>(({ as = "input", error, isValid, className, id, name, ...props }, ref) => {
  const inputId = id || name;
  const isTextArea = as === "text-area";

  // Prioridade: erro > válido > padrão
  const inputState: "invalid" | "valid" | "default" =
    error && error.length > 0 ? "invalid" : isValid ? "valid" : "default";

  const baseStyles =
    "  ring-offset-2 placeholder-transparent text-xs font-medium w-full text-left rounded-sm px-6 leading-[120%] bg-white focus:outline-none transition-all duration-300 peer";

  const stateStyles = {
    default: "border-2 border-black hover:bg-gray-100/50 ",
    valid:
      "border-2 not-focus:border-secondary-400 focus:ring-2 focus:ring-black not-focus:text-secondary-400",
    invalid:
      "border-2 not-focus:border-[#EB5757] not-focus:text-[#EB5757] focus:ring-2 focus:ring-black",
  };

  const inputPadding = isTextArea
    ? "pt-6 pb-2 not-focus:not-placeholder-shown:py-4 h-[130px] not-focus:not-placeholder-shown:text-sm"
    : "pt-6 pb-2 not-focus:not-placeholder-shown:py-4  not-focus:not-placeholder-shown:text-sm";

  const labelTopPosition = isTextArea
    ? "peer-placeholder-shown:top-6"
    : "peer-placeholder-shown:top-1/2";
  const labelTextPosition = isTextArea
    ? "peer-placeholder-shown:-translate-y-[50%]"
    : "peer-placeholder-shown:-translate-y-1/2";

  const combinedClassName = cn(
    baseStyles,
    stateStyles[inputState],
    inputPadding,
    className,
  );

  return (
    <div className="flex flex-col gap-1 w-full">
      <div className="relative">
        {isTextArea ? (
          <textarea
            id={inputId}
            name={name}
            ref={ref as React.Ref<HTMLTextAreaElement>}
            {...(props as TextareaHTMLAttributes<HTMLTextAreaElement>)}
            className={combinedClassName}
            aria-invalid={inputState === "invalid"}
            aria-describedby={error ? `${name}-error` : undefined}
          />
        ) : (
          <input
            id={inputId}
            name={name}
            ref={ref as React.Ref<HTMLInputElement>}
            {...(props as InputHTMLAttributes<HTMLInputElement>)}
            className={combinedClassName}
            aria-invalid={inputState === "invalid"}
            aria-describedby={error ? `${name}-error` : undefined}
          />
        )}
        {isValid && (
          <SuccessIcon className="size-4 absolute right-4 top-1/2 -translate-1/2 text-secondary-500 animate-fadeIn" />
        )}
        <label
          htmlFor={inputId}
          className={cn(
            "absolute left-6 font-medium text-black text-sm z-10 transition-all duration-300",
            labelTopPosition,
            labelTextPosition,
            "peer-focus:top-2 peer-focus:-translate-y-[10%] peer-focus:scale-90 peer-focus:text-[#A0A0A0]",
            "origin-top-left peer-not-placeholder-shown:top-2 peer-not-placeholder-shown:-translate-y-[10%] peer-not-placeholder-shown:scale-0  peer-not-placeholder-shown:text-transparent",
          )}
        >
          {props.placeholder}
        </label>
      </div>
      {error && (
        <span
          id={`${name}-error`}
          className="text-xs text-[#EB5757] font-medium"
          role="alert"
        >
          *{error}
        </span>
      )}
    </div>
  );
});

Input.displayName = "Input";
