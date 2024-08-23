import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { SideBarInput } from "./SideBarInput";
import '@testing-library/jest-dom'

describe("SideBarInput", () => {
  const onChangeMock = vi.fn();

  it("renders correctly with 'text' type", () => {
    render(
      <SideBarInput
        name="testName"
        subtitle="Test Subtitle"
        content="Test Content"
        onChange={onChangeMock}
        type="text"
      />
    );

    expect(screen.getByText("Test Subtitle")).toBeInTheDocument;
    const input = screen.getByRole("textbox");

    fireEvent.change(input, { target: { value: "New Content" } });
    expect(onChangeMock).toHaveBeenCalledWith("testName", "New Content");
  });

  it("renders correctly with 'select' type", () => {
    const options = [
      { value: "option1", label: "Option 1" },
      { value: "option2", label: "Option 2" },
    ];

    render(
      <SideBarInput
        name="testSelect"
        subtitle="Select Subtitle"
        content="option1"
        onChange={onChangeMock}
        type="select"
        options={options}
      />
    );

    expect(screen.getByText("Select Subtitle")).toBeInTheDocument;
    const select = screen.getByRole("combobox");
    expect(select).toHaveValue("option1");

    fireEvent.change(select, { target: { value: "option2" } });
    expect(onChangeMock).toHaveBeenCalledWith("testSelect", "option2");
  });

  it("renders correctly with 'checkboxSelect' type", () => {
    const options = [
      { value: "checkbox1", label: "Checkbox 1" },
      { value: "checkbox2", label: "Checkbox 2" },
    ];

    render(
      <SideBarInput
        name="testCheckboxSelect"
        subtitle="Checkbox Select Subtitle"
        content={["checkbox1"]}
        onChange={onChangeMock}
        type="checkboxSelect"
        options={options}
      />
    );

    expect(screen.getByText("Checkbox Select Subtitle")).toBeInTheDocument;
  });

  it("renders correctly with 'date' type", () => {

    render(
      <SideBarInput
        name="testDate"
        subtitle="Date Subtitle"
        content={new Date()}
        onChange={onChangeMock}
        type="date"
      />
    );

    expect(screen.getByText("Date Subtitle")).toBeInTheDocument;
    //might need more testing here - but the date selector is weird to interact with...
  });

  it("renders content correctly when not editable", () => {
    const testContent = "Non-editable content";

    render(
      <SideBarInput
        name="testNonEditable"
        subtitle="Non-editable Subtitle"
        content={testContent}
        onChange={onChangeMock}
        type="text"
        isEditable={false}
      />
    );

    expect(screen.getByText("Non-editable Subtitle")).toBeInTheDocument;
    expect(screen.getByText(testContent)).toBeInTheDocument;
  });
});