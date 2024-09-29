import { ReactNode } from "react";
import { SubTitle } from "../../Typography";
import {
  CheckBoxSelect,
  SelectOption,
} from "../../FormComponents/CheckBoxSelect/CheckBoxSelect";
import { Idea } from "../../../types";

/**
 * Side Bar Input
 * The required elements of the Idea sidebar input.
 *
 * @param {string} name - The name of the original idea element to be modified.
 * @param {string} subtitle - The subtitle of the sidebar element.
 * @param {ReactNode} content - The content of the sidebar element.
 * @param {(string, any) => void} onChange  - The function to call when the user changes the element.
 * @param {"text" | "select" | "checkboxSelect" | "date"} type - The display type to use for the element.
 * @param { { value: string; label: string }[]?} options - The list of options displayed to the user when the type is select or checkboxSelect.
 * @param {boolean?} isEditable - Whether the element is editable while admin mode is active.
 */

type SideBarInputProps = {
  //special carve-outs for nested properties that are read only.
  name: keyof Idea | "approvalDate" | "approvalUserId" | "generatedScore";
  subtitle: string;
  content: Idea[keyof Idea];
  onChange: (field: keyof Idea, content: Idea[keyof Idea]) => void;
  type: "text" | "select" | "checkboxSelect" | "date" | "number";
  options?: { value: string; label: string }[];
  isEditable?: boolean;
};

export function SideBarInput({
  name,
  subtitle,
  content,
  onChange,
  type,
  options,
  isEditable = true,
}: SideBarInputProps) {
  let inputElement: ReactNode;

  if (
    isEditable &&
    name !== "approvalDate" &&
    name !== "approvalUserId" &&
    name !== "generatedScore"
  ) {
    switch (type) {
      case "text":
        inputElement = (
          <input
            type="text"
            value={content as string}
            onChange={(event) => onChange(name, event.target.value)}
            className="w-full p-2 border border-gray-300 rounded-sm focus:border-blue-500 focus:outline-none"
          />
        );
        break;

      case "select":
        inputElement = (
          <select
            value={options?.find((opt) => opt.value === content)?.value ?? ""}
            onChange={(event) => onChange(name, event.target.value)}
            className={`w-full p-2 border border-gray-300 rounded-sm focus:border-blue-500 focus:outline-none ${
              content === "" ? "text-gray-400" : "text-black" // Placeholder is gray, selected options are black
            }`}
          >
            {/* The placeholder option will always be gray */}
            <option disabled value="" className="text-gray-400">
              {" "}
              Choose an option{" "}
            </option>

            {/* All other options will remain black in the dropdown */}
            {options?.map((option) => (
              <option
                key={option.value}
                value={option.value}
                className="text-black"
              >
                {option.label}
              </option>
            ))}
          </select>
        );
        break;

      case "number":
        inputElement = (
          <input
            type="text"
            value={content as string}
            onChange={(event) => {
              const value = event.target.value;

              if (/^\d*$/.test(value)) {
                onChange(name, value === "" ? 0 : Number(value));
              }
            }}
            className="w-full p-2 border border-gray-300 rounded-sm focus:border-blue-500 focus:outline-none"
          />
        );
        break;

      case "checkboxSelect":
        inputElement = (
          <CheckBoxSelect
            value={
              content
                ? (content as string[])?.map((value) => ({
                    value,
                    label:
                      options?.find((opt) => opt.value === value)?.label ?? "",
                  }))
                : []
            }
            items={(options ?? []).map(
              (opt) => ({ value: opt.value, label: opt.label } as SelectOption)
            )}
            onSelectChange={(selected) => {
              const selectedValues = selected.map((item) =>
                item.value.toLocaleString()
              );
              onChange(name, selectedValues as string[]);
            }}
          />
        );
        break;

      case "date":
        inputElement = (
          <input
            type="date"
            value={(content as Date)?.toISOString().split("T")[0]}
            onChange={(event) =>
              onChange(
                name,
                new Date(event.target.value).toISOString().split("T")[0]
              )
            }
            className="w-full p-2 border border-gray-300 rounded-sm focus:border-blue-500 focus:outline-none"
          />
        );
        break;

      default:
        inputElement = null;
    }
  } else {
    //we need to check for if the content is a date, because reactnodes and dates do not get along well together apparently
    inputElement =
      content instanceof Date ? (
        content.toLocaleDateString()
      ) : typeof content === "string" || typeof content === "number" ? (
        content
      ) : (
        <div>
          {content &&
            Object.entries(content).map(([key, value]) => (
              <p key={key}>{`${key}: ${value}`}</p>
            ))}
        </div>
      );
  }

  return (
    <div className="flex flex-col gap-1">
      <SubTitle>{subtitle}</SubTitle>
      {inputElement}
    </div>
  );
}
