import { useState } from "react";
import Select,{ components, GroupBase, OptionProps, MultiValue } from "react-select";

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
const Option = (props: OptionProps<SelectOption, true, GroupBase<SelectOption>>) => {
  // Destructure the isSelected and label properties from the props object.
  const { isSelected, label } = props;

  // Return the JSX element representing the Option component.
  return (
    <components.Option {...props}>
      {/* Render a div element with flexbox properties to align the checkbox and label. */}
      <div className="flex items-center gap-2">
        {/* Render an input element of type checkbox with the checked state based on isSelected. */}
        <input
          type="checkbox"
          checked={isSelected}
          onChange={(e) => {
            e.preventDefault()
          }}
        />
        {/* Render a label element with the label text. */}
        <label htmlFor="checkbox-select">{label}</label>
      </div>
    </components.Option>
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
  onSelectChange: (selected: MultiValue<SelectOption>) => Promise<boolean> | void;
}) {
  // Initialize the state for the selected options.
  const [selectedOptions, setSelectedOptions] = useState<MultiValue<SelectOption>>([]);

  /**
   * Handles the change event of the select dropdown.
   * @param {MultiValue<SelectOption>} selected - The selected options.
   * @returns {Promise<void>} - A promise that resolves when the selected options are updated.
   */
  const handleChange = async (selected: MultiValue<SelectOption>): Promise<void> => {
    if (onSelectChange) {
      const isSelectionValid = await onSelectChange(selected);

      if (isSelectionValid !== false) {
        setSelectedOptions(selected);
      }

    } else {
      // If no validation function is provided, update the selected options.
      setSelectedOptions(selected);
    }
  };

  return (
      <Select
        options={items}
        id="checkbox-select"
        isMulti
        closeMenuOnSelect={false}
        hideSelectedOptions={false}
        components={{ Option }}
        value={selectedOptions}
        onChange={handleChange}
        styles={{
          option: (provided) => ({
            ...provided,
            backgroundColor: 'transparent',
            color: 'inherit',
          }),
          control: (provided) => ({
            ...provided,
            minHeight: 'auto',
          }),
          multiValue: (provided) => ({
            ...provided,
            backgroundColor: 'transparent',
          }),
          multiValueLabel: (provided) => ({
            ...provided,
            color: 'inherit',
          }),
        }}
      />
  );
}

export default CheckBoxSelect;
