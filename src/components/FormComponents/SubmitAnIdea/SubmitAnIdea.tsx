import React, { useState } from "react";
import Select, { MultiValue } from "react-select";
import CheckBoxSelect, { SelectOption } from "../CheckBoxSelect/CheckBoxSelect";
import Button from "../../Button/Button";
import Modal from "../../Modal/Modal";
import { useNavigate } from "react-router-dom";
import { showSuccessToast, showErrorToast } from "../../../utils/Toast";

// Props interface specifying whether the user is an admin
interface SubmitAnIdeaFormProps {
  isAdmin: boolean;
}

// State interface defining the structure of the form's state
interface FormState {
  email: string;
  selectedCluster: SelectOption | null;
  selectedThemes: SelectOption[];
  selectedPillars: SelectOption[];
  selectedImpacts: SelectOption[];
  subject: string;
  innovationIdea: string;
  problemDescription: string;
  benefitDescription: string;
}

/**
 * SubmitAnIdeaForm Component
 * This component renders a form that allows users to submit innovative ideas. 
 * The form includes multiple select fields for choosing clusters, themes, success pillars, and impacts, as well as text areas for detailed descriptions.
 * Validation is applied to required fields, and a confirmation modal is displayed if the user attempts to cancel the submission.
 * 
 * @param {boolean} isAdmin - Indicates if the user has admin rights. Admins can edit the email field, while non-admins cannot.
 * @returns {ReactElement} The SubmitAnIdeaForm component to be rendered.
 */
const SubmitAnIdeaForm: React.FC<SubmitAnIdeaFormProps> = ({ isAdmin }) => {
  // Initial state setup for the form, including default values for each field
  const [formState, setFormState] = useState<FormState>({
    email: "david.wong@alburycity.nsw.gov.au",
    selectedCluster: null,
    selectedThemes: [],
    selectedPillars: [],
    selectedImpacts: [],
    subject: "",
    innovationIdea: "",
    problemDescription: "",
    benefitDescription: "",
  });

  // State to keep track of which form fields have validation errors
  const [errors, setErrors] = useState<{ [key in keyof FormState]?: boolean }>({});

  // State to control the visibility of the cancel confirmation modal
  const [showModal, setShowModal] = useState(false);

  // React Router hook for programmatic navigation
  const navigate = useNavigate();

  // Options for the Cluster select dropdown
  const clusters = [
    { value: "cluster1", label: "Assets, Sustainability & Environment" },
    { value: "cluster2", label: "Business & Lifestyle" },
    { value: "cluster3", label: "City Development" },
    { value: "cluster4", label: "City Landscapes" },
    { value: "cluster5", label: "City Projects" },
    { value: "cluster6", label: "Community & Place" },
    { value: "cluster7", label: "Engagement" },
    { value: "cluster8", label: "People and Culture" },
    { value: "cluster9", label: "Strategy & Performance" },
    { value: "cluster10", label: "Water & Wastewater" },
    { value: "cluster11", label: "Ideathon" },
  ];

  // Options for the Themes multi-select dropdown
  const themes = [
    { value: "theme1", label: "A caring community" },
    { value: "theme2", label: "A growing sustainable economy" },
    { value: "theme3", label: "A leading community" },
    { value: "theme4", label: "An enhanced natural environment" },
  ];

  // Options for the Success Pillars multi-select dropdown
  const pillars = [
    { value: "Option 1", label: "Option 1" },
    { value: "Option 2", label: "Option 2" },
  ];

  // Options for the Impacts multi-select dropdown
  const impacts = [
    { value: "Option A", label: "Option A" },
    { value: "Option B", label: "Option B" },
  ];

  /**
   * handleInputChange
   * Updates the form state when the user types in an input or textarea field.
   * This function is also responsible for clearing validation errors for the field if the input becomes valid.
   * 
   * @param {React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>} e - The event triggered by user input.
   */
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormState((prevState) => ({
      ...prevState,
      [name]: value,
    }));

    // Clear the error for this field if the input is now valid
    if (value.trim() !== "") {
      setErrors((prevErrors) => ({
        ...prevErrors,
        [name]: false,
      }));
    }
  };

  /**
   * handleMultiSelectChange
   * Updates the form state when the user selects or deselects options in a multi-select field.
   * This function also clears validation errors for the field if a valid selection is made.
   * 
   * @param {string} name - The name of the field being updated.
   * @returns {(selected: MultiValue<SelectOption>) => Promise<boolean>} - A function that updates the selected options in the form state.
   */
  const handleMultiSelectChange =
    (name: string) => async (selected: MultiValue<SelectOption>) => {
      setFormState((prevState) => ({
        ...prevState,
        [name]: selected as SelectOption[],
      }));

      // Clear the error for this field if there are selected options
      if (selected.length > 0) {
        setErrors((prevErrors) => ({
          ...prevErrors,
          [name]: false,
        }));
      }
      return Promise.resolve(true);
    };

  /**
   * validateForm
   * Performs validation checks on the required form fields.
   * If any required fields are missing or invalid, this function updates the `errors` state with the relevant flags.
   * 
   * @returns {boolean} - Returns true if all required fields are valid, otherwise false.
   */
  const validateForm = () => {
    const newErrors: { [key in keyof FormState]?: boolean } = {};
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    // Validate the email field
    if (!formState.email || !emailRegex.test(formState.email)) {
      newErrors.email = true;
    }
    // Validate that themes, pillars, and impacts have been selected
    if (!formState.selectedThemes.length) newErrors.selectedThemes = true;
    if (!formState.selectedPillars.length) newErrors.selectedPillars = true;
    if (!formState.selectedImpacts.length) newErrors.selectedImpacts = true;

    // Validate that the subject and benefit description fields are not empty
    if (!formState.subject) newErrors.subject = true;
    if (!formState.benefitDescription) newErrors.benefitDescription = true;

    // Update the errors state
    setErrors(newErrors);

    // Return true if there are no validation errors
    return Object.keys(newErrors).length === 0;
  };

  /**
   * handleSubmit
   * Handles the form submission event. If the form passes validation, the form data is logged, and a success message is displayed.
   * If validation fails, an error toast is shown prompting the user to complete all required fields.
   */
  const handleSubmit = () => {
    if (validateForm()) {
      console.log("Form Data Submitted:", formState);
      showSuccessToast(
        "Thank you! Your idea has been submitted. It will appear in the list once it has been approved."
      );
    } else {
      showErrorToast("Please complete all required fields.");
    }
  };

  /**
   * handleCancel
   * Displays the confirmation modal when the user attempts to cancel the form submission.
   */
  const handleCancel = () => {
    setShowModal(true);
  };

  /**
   * handleConfirmCancel
   * Redirects the user to the home page if they confirm the cancellation of the form submission.
   */
  const handleConfirmCancel = () => {
    navigate("/");
  };

  /**
   * handleCloseModal
   * Closes the confirmation modal without taking any further action.
   */
  const handleCloseModal = () => {
    setShowModal(false);
  };

  return (
    <>
      <div className="w-full mx-auto p-6 bg-white sm:px-28">
        <h1 className="text-2xl font-bold mb-6">Submit an idea</h1>

        {/* Email input field */}
        <div className="mb-4">
          <label
            htmlFor="email"
            className="block text-sm font-medium text-gray-700"
          >
            Requester <span className="text-red-500">*</span>
          </label>
          <input
            id="email"
            type="email"
            name="email"
            value={formState.email}
            onChange={handleInputChange}
            className={`h-13 mt-1 block w-full p-2 border ${
              errors.email ? "border-red-500" : "border-gray-300"
            } rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm ${
              !isAdmin ? "bg-gray-200" : "bg-white"
            }`}
            disabled={!isAdmin}
          />
        </div>

        {/* Cluster select field */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-4">
          <div className="w-full">
            <label
              htmlFor="selectedCluster"
              className="block text-sm font-medium text-gray-700"
            >
              Cluster
            </label>
            <Select
              id="selectedCluster"
              placeholder="Not specified"
              options={clusters}
              value={formState.selectedCluster}
              onChange={(option) =>
                setFormState({ ...formState, selectedCluster: option })
              }
              className="h-13 mt-1 w-full"
            />
          </div>

          {/* Themes multi-select field */}
          <div className="w-full">
            <label
              id="selectedThemesLabel"
              className="block text-sm font-medium text-gray-700"
            >
              Towards Albury 2050 Theme <span className="text-red-500">*</span>
            </label>
            <div
              id="selectedThemes"
              className="h-13 mt-1 w-full"
              aria-labelledby="selectedThemesLabel"
            >
              <CheckBoxSelect
                items={themes}
                onSelectChange={handleMultiSelectChange("selectedThemes")}
              />
            </div>
            {errors.selectedThemes && (
              <p className="text-red-500 text-sm">This field is required.</p>
            )}
          </div>

          {/* Pillars multi-select field */}
          <div className="w-full">
            <label
              id="selectedPillarsLabel"
              className="block text-sm font-medium text-gray-700"
            >
              AlburyCity Corporate Success Pillars{" "}
              <span className="text-red-500">*</span>
            </label>
            <div
              id="selectedPillars"
              className="h-13 mt-1 w-full"
              aria-labelledby="selectedPillarsLabel"
            >
              <CheckBoxSelect
                items={pillars}
                onSelectChange={handleMultiSelectChange("selectedPillars")}
              />
            </div>
            {errors.selectedPillars && (
              <p className="text-red-500 text-sm">This field is required.</p>
            )}
          </div>

          {/* Impacts multi-select field */}
          <div className="w-full">
            <label
              id="selectedImpactsLabel"
              className="block text-sm font-medium text-gray-700"
            >
              Who is impacted <span className="text-red-500">*</span>
            </label>
            <div
              id="selectedImpacts"
              className="h-13 mt-1 w-full"
              aria-labelledby="selectedImpactsLabel"
            >
              <CheckBoxSelect
                items={impacts}
                onSelectChange={handleMultiSelectChange("selectedImpacts")}
              />
            </div>
            {errors.selectedImpacts && (
              <p className="text-red-500 text-sm">This field is required.</p>
            )}
          </div>
        </div>

        {/* Subject input field */}
        <div className="mb-4 w-full">
          <label
            htmlFor="subject"
            className="block text-sm font-medium text-gray-700"
          >
            Subject <span className="text-red-500">*</span>
          </label>
          <input
            id="subject"
            type="text"
            name="subject"
            value={formState.subject}
            onChange={handleInputChange}
            className={`mt-1 h-13 block w-full p-2 border ${
              errors.subject ? "border-red-500" : "border-gray-300"
            } rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm`}
          />
          {errors.subject && (
            <p className="text-red-500 text-sm">This field is required.</p>
          )}
        </div>

        {/* Innovation Idea text area */}
        <div className="mb-4 w-full">
          <label
            htmlFor="innovationIdea"
            className="block text-sm font-medium text-gray-700"
          >
            What is your innovation idea?
          </label>
          <textarea
            id="innovationIdea"
            name="innovationIdea"
            value={formState.innovationIdea}
            onChange={handleInputChange}
            className="mt-1 min-h-24 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
          />
        </div>

        {/* Problem Description text area */}
        <div className="mb-4 w-full">
          <label
            htmlFor="problemDescription"
            className="block text-sm font-medium text-gray-700"
          >
            Describe the problem or opportunity? Why is it important to solve?
          </label>
          <textarea
            id="problemDescription"
            name="problemDescription"
            value={formState.problemDescription}
            onChange={handleInputChange}
            className="mt-1 min-h-32 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
          />
        </div>

        {/* Benefit Description text area */}
        <div className="mb-6 w-full">
          <label
            htmlFor="benefitDescription"
            className="block text-sm font-medium text-gray-700"
          >
            Describe the Benefit <span className="text-red-500">*</span>
          </label>
          <textarea
            id="benefitDescription"
            name="benefitDescription"
            value={formState.benefitDescription}
            onChange={handleInputChange}
            placeholder="Describe the benefit from this idea. For example, financial saving, time saving, sustainability/environmental and/or wellbeing."
            className={`h-24 mt-1 block w-full p-2 border ${
              errors.benefitDescription ? "border-red-500" : "border-gray-300"
            } rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm placeholder:text-sm sm:placeholder:text-xs`}
          />
          {errors.benefitDescription && (
            <p className="text-red-500 text-sm">This field is required.</p>
          )}
        </div>

        {/* Submit and Cancel buttons */}
        <div className="flex justify-end gap-4">
          <Button
            size="sm"
            fontSize="sm"
            buttonColour="bg-AlburyCoral"
            onClick={handleCancel}
          >
            Cancel
          </Button>
          <Button
            size="sm"
            fontSize="sm"
            buttonColour="bg-AlburyAqua"
            onClick={handleSubmit}
          >
            Submit
          </Button>
        </div>
      </div>

      {/* Modal for cancelling submission */}
      {showModal && (
        <Modal
          header="Confirmation"
          body="Are you sure you want to proceed?"
          buttons={[
            {
              buttonText: "No",
              buttonColor: "bg-AlburyCoral",
              size: "sm",
              textSize: "sm",
              onClick: () => handleCloseModal(),
            },
            {
              buttonText: "Yes",
              buttonColor: "bg-AlburyAqua",
              size: "sm",
              textSize: "sm",
              onClick: () => handleConfirmCancel(),
            },
          ]}
          showModal={true}
        />
      )}
    </>
  );
};

export default SubmitAnIdeaForm;
