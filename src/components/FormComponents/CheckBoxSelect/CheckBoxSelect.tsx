import { useState } from "react";
import Select, {
  components,
  GroupBase,
  OptionProps,
  MultiValue,
  ClearIndicatorProps,
} from "react-select";

export interface SelectOption {
  value: string | number | boolean | { [key: string]: unknown };
  label: string;
}

/**
 * Custom Option component for the CheckBoxSelect component.
 * This component renders each option in the select dropdown as a checkbox.
 *
 * @param {OptionProps<SelectOption, true, GroupBase<SelectOption>>} props - The props for the Option component.
 * @returns {JSX.Element} - The JSX element representing the Option component.
 */
const Option = (
  props: OptionProps<SelectOption, true, GroupBase<SelectOption>>
): JSX.Element => {
  const { isSelected, label } = props;

  return (
    <components.Option {...props}>
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={isSelected}
          onChange={() => null} // Prevent React warning, checkbox state is controlled by Select
        />
        <label>{label}</label>
      </div>
    </components.Option>
  );
};

/**
 * Custom ClearIndicator component to clear the selection.
 */
const ClearIndicator = (
  props: ClearIndicatorProps<SelectOption, true>
): JSX.Element => {
  const { clearValue } = props;

  return (
    <div onClick={clearValue} style={{ cursor: "pointer" }}>
      <components.ClearIndicator {...props}>
        <span>✕</span>
      </components.ClearIndicator>
    </div>
  );
};

/**
 * CheckBoxSelect component.
 * This component renders a select dropdown with checkbox options.
 *
 * @param {Object} props - The props for the CheckBoxSelect component.
 * @param {Array<SelectOption>} props.items - The options for the select dropdown.
 * @param {Function} props.onSelectChange - The function to call when the selected options change.
 * @param {MultiValue<SelectOption>?} props.value - The current selected options.
 * @returns {JSX.Element} - The JSX element representing the CheckBoxSelect component.
 */
export function CheckBoxSelect({
  items,
  onSelectChange,
  value,
}: {
  items: SelectOption[];
  onSelectChange: (
    selected: MultiValue<SelectOption>
  ) => Promise<boolean> | void;
  value: MultiValue<SelectOption>;
}) {
  const [selectedOptions, setSelectedOptions] =
    useState<MultiValue<SelectOption>>(value);

  const handleChange = async (
    selected: MultiValue<SelectOption>
  ): Promise<void> => {
    const isSelectionValid = await onSelectChange(selected);

    if (isSelectionValid !== false) {
      setSelectedOptions(selected || []); // Handle clear selections properly
    }
  };

  return (
    <Select
      options={items}
      id="checkbox-select"
      isMulti
      closeMenuOnSelect={false}
      hideSelectedOptions={false}
      components={{ Option, ClearIndicator }}
      value={selectedOptions}
      onChange={handleChange}
      placeholder="Choose all applicable options..."
      isClearable
      styles={{
        placeholder: (provided) => ({
          ...provided,
          color: "#9CA3AF", // Equivalent to Tailwind's gray-400
        }),
        option: (provided) => ({
          ...provided,
          backgroundColor: "transparent",
          color: "inherit",
        }),
        control: (provided) => ({
          ...provided,
          minHeight: "auto",
        }),
        multiValue: (provided) => ({
          ...provided,
          backgroundColor: "transparent",
        }),
        multiValueLabel: (provided) => ({
          ...provided,
          color: "inherit",
        }),
      }}
    />
  );
}

export default CheckBoxSelect;
