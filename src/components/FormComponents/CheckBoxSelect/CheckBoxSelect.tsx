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
) => {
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
const ClearIndicator = (props: ClearIndicatorProps<any>) => {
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
 * @returns {JSX.Element} - The JSX element representing the CheckBoxSelect component.
 */
export function CheckBoxSelect({
  items,
  onSelectChange,
}: {
  items: SelectOption[];
  onSelectChange: (
    selected: MultiValue<SelectOption>
  ) => Promise<boolean> | void;
}) {
  const [selectedOptions, setSelectedOptions] = useState<
    MultiValue<SelectOption>
  >([]);

  const handleChange = async (
    selected: MultiValue<SelectOption>
  ): Promise<void> => {
    if (onSelectChange) {
      const isSelectionValid = await onSelectChange(selected);

      if (isSelectionValid !== false) {
        setSelectedOptions(selected || []); // Handle clear selections properly
      }
    } else {
      setSelectedOptions(selected || []); // Ensure empty array is set on clear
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
