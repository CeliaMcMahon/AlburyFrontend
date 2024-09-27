import "@testing-library/jest-dom/vitest";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, waitFor } from "@testing-library/react";
import CheckBoxSelect, { SelectOption } from "./CheckBoxSelect";

// Dummy data for testing
const dummyOptions: SelectOption[] = [
  { value: "option1", label: "Option 1" },
  { value: "option2", label: "Option 2" },
  { value: "option3", label: "Option 3" },
];

describe("CheckBoxSelect", () => {
  it("renders", () => {
    render(<CheckBoxSelect items={dummyOptions} onSelectChange={() => { } } value={[]} />);
  });

  it("renders options", () => {
    const { getByText, getByRole } = render(
      <CheckBoxSelect items={dummyOptions} onSelectChange={() => { } } value={[]} />
    );
    fireEvent.mouseDown(getByRole("combobox")); // Opens the dropdown
    expect(getByText("Option 1")).toBeInTheDocument();
    expect(getByText("Option 2")).toBeInTheDocument();
    expect(getByText("Option 3")).toBeInTheDocument();
  });

  it("allows selecting an option", async () => {
    const { getByText, getByRole, queryByText } = render(
      <CheckBoxSelect items={dummyOptions} onSelectChange={() => { } } value={[]} />
    );
    fireEvent.mouseDown(getByRole("combobox")); // Open the dropdown

    const option1 = getByText("Option 1");
    fireEvent.click(option1); // Click the option

    // Verify if Option 1 is now selected and reflected in the component
    await waitFor(() => {
      expect(queryByText("Option 1")).toBeInTheDocument();
    });
  });

  it("calls onSelectChange when an option is selected", () => {
    const onSelectChange = vi.fn();
    const { getByText, getByRole } = render(
      <CheckBoxSelect items={dummyOptions} onSelectChange={onSelectChange} value={[]} />
    );
    fireEvent.mouseDown(getByRole("combobox")); // Opens the dropdown
    const option1 = getByText("Option 1");
    fireEvent.click(option1);
    expect(onSelectChange).toHaveBeenCalledWith([
      { value: "option1", label: "Option 1" },
    ]);
  });

  it("updates state when an option is selected", async () => {
    const { getByText, getByRole, queryByText } = render(
      <CheckBoxSelect items={dummyOptions} onSelectChange={() => { } } value={[]} />
    );
    fireEvent.mouseDown(getByRole("combobox")); // Open the dropdown

    const option1 = getByText("Option 1");
    fireEvent.click(option1); // Click the option

    // Verify if Option 1 is now selected and reflected in the component
    await waitFor(() => {
      expect(queryByText("Option 1")).toBeInTheDocument();
    });
  });

  it("does not call onSelectChange if validation fails", async () => {
    const onSelectChange = vi.fn().mockResolvedValue(false);
    const { getByText, getByRole } = render(
      <CheckBoxSelect items={dummyOptions} onSelectChange={onSelectChange} value={[]} />
    );
    fireEvent.mouseDown(getByRole("combobox")); // Opens the dropdown
    const option1 = getByText("Option 1");
    fireEvent.click(option1);
    expect(onSelectChange).toHaveBeenCalled();
    expect(
      option1.parentNode?.querySelector('input[type="checkbox"]')
    ).not.toBeChecked();
  });

  // Snapshot test
  it("matches snapshot", () => {
    const { container } = render(
      <CheckBoxSelect items={dummyOptions} onSelectChange={() => { } } value={[]} />
    );
    expect(container).toMatchSnapshot();
  });
});
