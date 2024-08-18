import React, { useState } from "react";
import Select, { MultiValue } from "react-select";
import CheckBoxSelect, { SelectOption } from "../CheckBoxSelect/CheckBoxSelect";
import Button from "../../Button/Button";
import Modal from "../../Modal/Modal";
import { useNavigate } from "react-router-dom";
import { showSuccessToast, showErrorToast } from "../../../utils/Toast";

interface SubmitAnIdeaFormProps {
  isAdmin: boolean;
}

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
 * A form component that allows users to submit their innovative ideas. The form includes fields for selecting a cluster, themes, success pillars, and impacts, along with text fields for the subject, innovation idea, problem description, and benefit description. The component also includes validation and displays a modal confirmation prompt when canceling the form submission.
 * 
 * @param {boolean} isAdmin - Determines whether the user has admin privileges. If true, the email field is editable; otherwise, it is disabled and slightly greyed out.
 * @returns {ReactElement} The rendered SubmitAnIdeaForm component.
 */
const SubmitAnIdeaForm: React.FC<SubmitAnIdeaFormProps> = ({ isAdmin }) => {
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

  const [errors, setErrors] = useState<{ [key in keyof FormState]?: boolean }>(
    {}
  );
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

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
  const themes = [
    { value: "theme1", label: "A caring community" },
    { value: "theme2", label: "A growing sustainable economy" },
    { value: "theme3", label: "A leading community" },
    { value: "theme4", label: "An enhanced natural environment" },
  ];
  const pillars = [
    { value: "Option 1", label: "Option 1" },
    { value: "Option 2", label: "Option 2" },
  ];
  const impacts = [
    { value: "Option A", label: "Option A" },
    { value: "Option B", label: "Option B" },
  ];

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormState({
      ...formState,
      [name]: value,
    });

    if (value.trim() !== "") {
      setErrors((prevErrors) => ({
        ...prevErrors,
        [name]: false,
      }));
    }
  };

  const handleMultiSelectChange =
    (name: string) => async (selected: MultiValue<SelectOption>) => {
      setFormState({
        ...formState,
        [name]: selected as SelectOption[],
      });

      if (selected.length > 0) {
        setErrors((prevErrors) => ({
          ...prevErrors,
          [name]: false,
        }));
      }
      return Promise.resolve(true);
    };

  const validateForm = () => {
    const newErrors: { [key in keyof FormState]?: boolean } = {};
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (!formState.email || !emailRegex.test(formState.email)) {
      newErrors.email = true;
    }
    if (!formState.selectedThemes.length) newErrors.selectedThemes = true;
    if (!formState.selectedPillars.length) newErrors.selectedPillars = true;
    if (!formState.selectedImpacts.length) newErrors.selectedImpacts = true;
    if (!formState.subject) newErrors.subject = true;
    if (!formState.benefitDescription) newErrors.benefitDescription = true;

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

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

  const handleCancel = () => {
    setShowModal(true);
  };

  const handleConfirmCancel = () => {
    navigate("/");
  };

  const handleCloseModal = () => {
    setShowModal(false);
  };

  return (
    <>
      <div className="w-full mx-auto p-6 bg-white sm:px-28">
        <h1 className="text-2xl font-bold mb-6">Submit an idea</h1>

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

      {/* Modal for confirmation */}
      <Modal
        header="Cancel"
        body="Are you sure you want to cancel this idea submission? All changes will be lost."
        submitButtonText="Yes"
        cancelButtonText="No"
        submitButtonSize="sm"
        cancelButtonSize="sm"
        submitButtonTextSize="sm"
        cancelButtonTextSize="sm"
        onSubmit={handleConfirmCancel}
        onCancel={handleCloseModal}
        showModal={showModal}
      />
    </>
  );
};

export default SubmitAnIdeaForm;
