import { ReactNode } from "react";
import { SubTitle, Text } from "../../Typography";
import { CheckBoxSelect, SelectOption } from "../../FormComponents/CheckBoxSelect/CheckBoxSelect";


/**
 * Side Bar Input
 * The required elements of the Idea sidebar input.
 * 
 * @param {string} subtitle - The subtitle of the sidebar element. 
 * @param {ReactNode} content - The content of the sidebar element. 
 * @param {(any) => void} onChange  - The function to call when the user changes the element.
 * @param {"text" | "select" | "checkboxSelect" | "date"} type - The display type to use for the element. 
 * @param { { value: string; label: string }[]} options - The list of options displayed to the user within the element. 
 * @param {boolean?} isEditable - Whether the element is editable while admin mode is active. 
 */

type SideBarInputProps = {
  subtitle: string;
  content: ReactNode
  onChange: (value: any) => void;
  type: "text" | "select" | "checkboxSelect" | "date";
  options?: { value: string; label: string }[];
  isEditable?: boolean;
};

export function SideBarInput({
  subtitle,
  content,
  onChange,
  type,
  options,
  isEditable = true,
}: SideBarInputProps) {
  let inputElement: ReactNode;

  if (!isEditable) {
    return (
        <div className="flex flex-col gap-1">
        <SubTitle>{subtitle}</SubTitle>
        <Text>{content}</Text>
        </div>
    )
  }

  switch (type) {

    case "text":
      inputElement = (
        <input
          type="text"
          content={content as string}
          onChange={(e) => onChange(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded-sm focus:border-blue-500 focus:outline-none"
          disabled={!isEditable}
        />
      );
      break;

    case "select":
      inputElement = (
        <select
          content={content as string}
          onChange={(e) => onChange(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded-sm focus:border-blue-500 focus:outline-none"
          disabled={!isEditable}
        >
          {options?.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      );
      break;

    case "checkboxSelect":
      inputElement = (
        <CheckBoxSelect
          items={(options ?? []).map(
            (opt) => ({ value: opt.value, label: opt.label } as SelectOption)
          )}
          onSelectChange={(selected) => {
            const selectedValues = selected.map(
              (item: { value: any }) => item.value
            );
            onChange(selectedValues);
          }}
        />
      );
      break;

    case "date":
      inputElement = (
        <input
          type="date"
          content={(content?.toString())}
          onChange={(e) => onChange(new Date(e.target.value))}
          className="w-full p-2 border border-gray-300 rounded-sm focus:border-blue-500 focus:outline-none"
          disabled={!isEditable}
        />
      );
      break;

    default:
      inputElement = null;
  }

  return (
    <div className="flex flex-col gap-1">
      <SubTitle>{subtitle}</SubTitle>
      <Text>{inputElement}</Text>
    </div>
  );
}
