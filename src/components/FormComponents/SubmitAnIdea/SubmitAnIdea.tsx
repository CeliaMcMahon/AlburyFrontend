import React, { useEffect, useState } from "react";
import Select, { MultiValue } from "react-select";
import CheckBoxSelect, { SelectOption } from "../CheckBoxSelect/CheckBoxSelect";
import Button from "../../Button/Button";
import Modal from "../../Modal/Modal";
import { useNavigate } from "react-router-dom";
import { showErrorToast } from "../../../utils/Toast";
import { useCluster } from "../../../hooks/Clusters/useClusters";
import { useSuccessPillar } from "../../../hooks/SuccessPillars/useSuccessPillars";
import { useImpact } from "../../../hooks/Impacts/useImpacts";
import { useToward2050 } from "../../../hooks/Toward2050s/useToward2050s";
import useUser from "../../../hooks/Auth/useUser";
import useAllStaffGroupUsers from "../../../hooks/Auth/useAllStaffGroupUsers";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useCreateIdea } from "../../../hooks/Ideas/useCreateIdea";

// State interface defining the structure of the form's state
interface FormState {
  email: string;
  selectedUserId: string;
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
 * @returns {ReactElement} The SubmitAnIdeaForm component to be rendered.
 */
const SubmitAnIdeaForm: React.FC = () => {
  const { user, isAdmin, userId, isLoading: userLoading } = useUser(); // Use useUser to get the current user's details
  const { users, isLoading: isUsersLoading } = useAllStaffGroupUsers(); // Fetch all users using your hook

  // Initial state setup for the form, including default values for each field
  const [formState, setFormState] = useState<FormState>({
    email: !userLoading && user ? user.username : "",
    selectedUserId: "",
    selectedCluster: null,
    selectedThemes: [],
    selectedPillars: [],
    selectedImpacts: [],
    subject: "",
    innovationIdea: "",
    problemDescription: "",
    benefitDescription: "",
  });

  // Keep Requester email in sync with the logged-in user once user loads
  useEffect(() => {
    if (user?.username) {
      setFormState((prev) => ({
        ...prev,
        email: prev.email || user.username, // don’t clobber admin selection
      }));
    }
  }, [user?.username]);

  const { createIdea } = useCreateIdea();

  // State to keep track of which form fields have validation errors
  const [errors, setErrors] = useState<{ [key in keyof FormState]?: boolean }>(
    {}
  );

  // State to control the visibility of the cancel confirmation modal
  const [showModal, setShowModal] = useState(false);

  // React Router hook for programmatic navigation
  const navigate = useNavigate();

  const { clusters } = useCluster();

  // Options for the Themes multi-select dropdown
  const { toward2050s } = useToward2050();

  // Options for the Success Pillars multi-select dropdown
  const { successPillars } = useSuccessPillar();

  // Options for the Impacts multi-select dropdown
  const { impacts } = useImpact();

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
      try {
        createIdea({
          name: formState.subject,
          description: `${formState.innovationIdea}\n\n${formState.problemDescription}`,
          benefit: formState.benefitDescription,
          ideatorClusterId: formState.selectedCluster?.value as string,
          towards2050Ids: formState.selectedThemes.map(
            (theme) => theme.value
          ) as string[],
          successPillarIds: formState.selectedPillars.map(
            (pillar) => pillar.value
          ) as string[],
          impactIds: formState.selectedImpacts.map(
            (impact) => impact.value
          ) as string[],
          userId: formState.selectedUserId || userId || "",
        });
        navigate("/");
      } catch (error) {
        // Show error toast on failure
        showErrorToast("An error occurred while submitting the idea.");
      }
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
      <ToastContainer style={{ width: "auto" }} />
      <div className="w-full p-6 mx-auto bg-white sm:px-28">
        <h1 className="mb-6 text-2xl font-bold">Submit an idea</h1>

        {/* Email input field */}
        <div className="mb-4">
          <label
            htmlFor="email"
            className="block text-sm font-medium text-gray-700"
          >
            Requester <span className="text-red-500">*</span>
          </label>

          {isAdmin ? (
            // If the user is an admin, show the Select dropdown
            <Select
              id="email"
              isLoading={isUsersLoading}
              placeholder={user?.username || "Select a requester..."}
              options={users?.map((user) => ({
                id: user.id,
                displayName: user.displayName,
                mail: user.mail,
              }))}
              getOptionLabel={(option) => option.mail} // Display the email address in the dropdown
              getOptionValue={(option) => option.mail} // Use email as the identifier
              value={
                users?.find((u) => u.mail === formState.email) ||
                users?.find((u) => u.id === userId) ||
                null
              }
              onChange={(selectedOption) => {
                setFormState((prevState) => ({
                  ...prevState,
                  email: selectedOption?.mail || "",
                  selectedUserId: selectedOption?.id || "",
                }));
              }}
              className="w-full mt-1"
              isClearable
            />
          ) : (
            // If the user is not an admin, show a read-only non-interactive div
            <div
              id="email"
              className="h-13 mt-1 block w-full p-2 border border-gray-300 rounded-md bg-gray-200"
              style={{
                pointerEvents: "none", // No interaction
                userSelect: "none", // No text selection
                whiteSpace: "nowrap", // Ensure the text stays on one line
                overflow: "hidden", // Hide the overflowed text
                textOverflow: "ellipsis", // Show "..." when the text overflows
              }}
            >
              {formState.email || user?.username || ""}
            </div>
          )}
        </div>

        {/* Cluster select field */}
        <div className="grid grid-cols-1 gap-6 mb-4 sm:grid-cols-2">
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
              options={clusters?.map((cluster) => ({
                label: cluster.name,
                value: cluster.id,
              }))}
              value={formState.selectedCluster}
              onChange={(option) =>
                setFormState({ ...formState, selectedCluster: option })
              }
              className="w-full mt-1 h-13"
              styles={{
                placeholder: (provided) => ({
                  ...provided,
                  color: "#9CA3AF", // Tailwind gray-400 equivalent
                }),
              }}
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
              className="w-full mt-1 h-13"
              aria-labelledby="selectedThemesLabel"
            >
              <CheckBoxSelect
                items={
                  toward2050s?.map((towards2050Theme) => ({
                    label: towards2050Theme.name ?? "",
                    value: towards2050Theme.id ?? "",
                  })) ?? []
                }
                onSelectChange={handleMultiSelectChange("selectedThemes")}
                value={[]}
              />
            </div>
            {errors.selectedThemes && (
              <p className="text-sm text-red-500">This field is required.</p>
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
              className="w-full mt-1 h-13"
              aria-labelledby="selectedPillarsLabel"
            >
              <CheckBoxSelect
                items={
                  successPillars?.map((successPillar) => ({
                    label: successPillar.name ?? "",
                    value: successPillar.id ?? "",
                  })) ?? []
                }
                onSelectChange={handleMultiSelectChange("selectedPillars")}
                value={[]}
              />
            </div>
            {errors.selectedPillars && (
              <p className="text-sm text-red-500">This field is required.</p>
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
              className="w-full mt-1 h-13"
              aria-labelledby="selectedImpactsLabel"
            >
              <CheckBoxSelect
                items={
                  impacts?.map((impact) => ({
                    label: impact.name,
                    value: impact.id,
                  })) ?? []
                }
                onSelectChange={handleMultiSelectChange("selectedImpacts")}
                value={[]}
              />
            </div>
            {errors.selectedImpacts && (
              <p className="text-sm text-red-500">This field is required.</p>
            )}
          </div>
        </div>

        {/* Subject input field */}
        <div className="w-full mb-4">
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
            <p className="text-sm text-red-500">This field is required.</p>
          )}
        </div>

        {/* Innovation Idea text area */}
        <div className="w-full mb-4">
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
            className="block w-full p-2 mt-1 border border-gray-300 rounded-md shadow-sm min-h-24 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
          />
        </div>

        {/* Problem Description text area */}
        <div className="w-full mb-4">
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
            className="block w-full p-2 mt-1 border border-gray-300 rounded-md shadow-sm min-h-32 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
          />
        </div>

        {/* Benefit Description text area */}
        <div className="w-full mb-6">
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
            <p className="text-sm text-red-500">This field is required.</p>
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
