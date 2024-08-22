import { render, screen, fireEvent } from "@testing-library/react";
import { SideBarInput } from "./SideBarInput";
import { describe, it, expect, vi } from "vitest";

describe("SideBarInput Component", () => {
  it("renders text input when type is 'text'", () => {
    render(
      <SideBarInput
        subtitle="Test Text Input"
        content="Test Value"
        onChange={() => {}}
        type="text"
      />
    );
    expect(screen.getByDisplayValue("Test Value")).toBeInTheDocument();
  });

  it("renders select input when type is 'select'", () => {
    render(
      <SideBarInput
        subtitle="Test Select Input"
        content="option1"
        onChange={() => {}}
        type="select"
        options={[
          { value: "option1", label: "Option 1" },
          { value: "option2", label: "Option 2" },
        ]}
      />
    );
    expect(screen.getByDisplayValue("Option 1")).toBeInTheDocument();
  });

  it("renders date input when type is 'date'", () => {
    render(
      <SideBarInput
        subtitle="Test Date Input"
        content={new Date("2023-08-21").toISOString().slice(0, 10)}
        onChange={() => {}}
        type="date"
      />
    );
    expect(screen.getByDisplayValue("2023-08-21")).toBeInTheDocument();
  });

  it("renders checkboxSelect input when type is 'checkboxSelect'", () => {
    render(
      <SideBarInput
        subtitle="Test Checkbox Select"
        content={["option1", "option2"]}
        onChange={() => {}}
        type="checkboxSelect"
        options={[
          { value: "option1", label: "Option 1" },
          { value: "option2", label: "Option 2" },
        ]}
      />
    );
    expect(screen.getByText("Choose all applicable options...")).toBeInTheDocument();
  });

  it("disables input when isEditable is false", () => {
    render(
      <SideBarInput
        subtitle="Non-Editable Input"
        content="Test Value"
        onChange={() => {}}
        type="text"
        isEditable={false}
      />
    );
    expect(screen.getByDisplayValue("Test Value")).toBeDisabled();
  });

  it("calls onChange when text input value changes", () => {
    const handleChange = vi.fn();
    render(
      <SideBarInput
        subtitle="Change Event Input"
        content=""
        onChange={handleChange}
        type="text"
      />
    );
    fireEvent.change(screen.getByDisplayValue(""), { target: { value: "New Value" } });
    expect(handleChange).toHaveBeenCalledWith("New Value");
  });
});