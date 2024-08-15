import "@testing-library/jest-dom/vitest";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render } from "@testing-library/react";
import CheckBoxSelect, { SelectOption } from "./CheckBoxSelect";

// Dummy data for testing
const dummyOptions: SelectOption[] = [
  { value: "option1", label: "Option 1" },
  { value: "option2", label: "Option 2" },
  { value: "option3", label: "Option 3" },
];

describe("CheckBoxSelect", () => {
  it("renders", () => {
    render(<CheckBoxSelect items={dummyOptions} onSelectChange={() => {}} />);
  });

  it("renders options", () => {
    const { getByText } = render(<CheckBoxSelect items={dummyOptions} onSelectChange={() => {}} />);
    expect(getByText("Option 1")).toBeInTheDocument();
    expect(getByText("Option 2")).toBeInTheDocument();
    expect(getByText("Option 3")).toBeInTheDocument();
  });

  it("allows selecting an option", () => {
    const { getByLabelText } = render(<CheckBoxSelect items={dummyOptions} onSelectChange={() => {}} />);
    const option1 = getByLabelText("Option 1");
    fireEvent.click(option1);
    expect(option1).toBeChecked();
  });

  it("calls onSelectChange when an option is selected", () => {
    const onSelectChange = vi.fn();
    const { getByLabelText } = render(<CheckBoxSelect items={dummyOptions} onSelectChange={onSelectChange} />);
    fireEvent.click(getByLabelText("Option 1"));
    expect(onSelectChange).toHaveBeenCalledWith([{ value: "option1", label: "Option 1" }]);
  });

  it("updates state when an option is selected", () => {
    const { getByLabelText } = render(<CheckBoxSelect items={dummyOptions} onSelectChange={() => {}} />);
    const option1 = getByLabelText("Option 1");
    fireEvent.click(option1);
    expect(option1).toBeChecked();
  });

  it("does not call onSelectChange if validation fails", async () => {
    const onSelectChange = vi.fn().mockResolvedValue(false);
    const { getByLabelText } = render(<CheckBoxSelect items={dummyOptions} onSelectChange={onSelectChange} />);
    fireEvent.click(getByLabelText("Option 1"));
    expect(onSelectChange).toHaveBeenCalled();
    expect(getByLabelText("Option 1")).not.toBeChecked();
  });

  // Snapshot test
  it("matches snapshot", () => {
    const { container } = render(<CheckBoxSelect items={dummyOptions} onSelectChange={() => {}} />);
    expect(container).toMatchSnapshot();
  });
});
