import React, { useState } from "react";
import Select, { MultiValue } from "react-select";
import CheckBoxSelect, { SelectOption } from "../CheckBoxSelect/CheckBoxSelect";
import Button from "../../Button/Button";
import Modal from "../../Modal/Modal";
import { useNavigate } from "react-router-dom";

interface SubmitIdeaFormProps {
  isAdmin: boolean;
}

const SubmitIdeaForm: React.FC<SubmitIdeaFormProps> = ({ isAdmin }) => {
  const [formState, setFormState] = useState({
    email: "david.wong@alburycity.nsw.gov.au",
    selectedCluster: null as SelectOption | null,
    selectedThemes: [] as SelectOption[],
    selectedPillars: [] as SelectOption[],
    selectedImpacts: [] as SelectOption[],
    subject: "",
    innovationIdea: "",
    problemDescription: "",
    benefitDescription: "",
  });

  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

  const clusters = [
    { value: "cluster0", label: "Not specified" },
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
  };

  const handleMultiSelectChange =
    (name: string) => async (selected: MultiValue<SelectOption>) => {
      setFormState({
        ...formState,
        [name]: selected as SelectOption[],
      });
      // Return a resolved Promise with true if needed, otherwise return void
      return Promise.resolve(true);
    };

  const handleSubmit = () => {
    console.log("Form Data Submitted:", formState);
  };

  const handleCancel = () => {
    setShowModal(true);
  };

  const handleConfirmCancel = () => {
    navigate("/"); // Redirect to home page
  };

  const handleCloseModal = () => {
    setShowModal(false);
  };

  isAdmin = false; // For testing purposes

  return (
    <>
      <div className="w-full mx-auto p-6 bg-white sm:px-28">
        <h1 className="text-2xl font-bold mb-6">Submit an idea</h1>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700">
            Requester *
          </label>
          <input
            type="email"
            name="email"
            value={formState.email}
            onChange={handleInputChange}
            className={`mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm ${
              !isAdmin ? "bg-gray-200" : "bg-white"
            }`}
            disabled={!isAdmin}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-4">
          <div className="w-full">
            <label className="block text-sm font-medium text-gray-700">
              Cluster
            </label>
            <Select
              options={clusters}
              value={formState.selectedCluster}
              onChange={(option) =>
                setFormState({ ...formState, selectedCluster: option })
              }
              className="mt-1 w-full"
            />
          </div>

          <div className="w-full">
            <label className="block text-sm font-medium text-gray-700">
              Towards Albury 2050 Theme *
            </label>
            <CheckBoxSelect
              items={themes}
              onSelectChange={handleMultiSelectChange("selectedThemes")}
            />
          </div>

          <div className="w-full">
            <label className="block text-sm font-medium text-gray-700">
              AlburyCity Corporate Success Pillars *
            </label>
            <CheckBoxSelect
              items={pillars}
              onSelectChange={handleMultiSelectChange("selectedPillars")}
            />
          </div>

          <div className="w-full">
            <label className="block text-sm font-medium text-gray-700">
              Who is impacted *
            </label>
            <CheckBoxSelect
              items={impacts}
              onSelectChange={handleMultiSelectChange("selectedImpacts")}
            />
          </div>
        </div>

        <div className="mb-4 w-full">
          <label className="block text-sm font-medium text-gray-700">
            Subject *
          </label>
          <input
            type="text"
            name="subject"
            value={formState.subject}
            onChange={handleInputChange}
            className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
          />
        </div>

        <div className="mb-4 w-full">
          <label className="block text-sm font-medium text-gray-700">
            What is your innovation idea?
          </label>
          <textarea
            name="innovationIdea"
            value={formState.innovationIdea}
            onChange={handleInputChange}
            className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
          />
        </div>

        <div className="mb-4 w-full">
          <label className="block text-sm font-medium text-gray-700">
            Describe the problem or opportunity? Why is it important to solve?
          </label>
          <textarea
            name="problemDescription"
            value={formState.problemDescription}
            onChange={handleInputChange}
            className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
          />
        </div>

        <div className="mb-6 w-full">
          <label className="block text-sm font-medium text-gray-700">
            Describe the Benefit *
          </label>
          <textarea
            name="benefitDescription"
            value={formState.benefitDescription}
            onChange={handleInputChange}
            placeholder="Describe the benefit from this idea. For example, financial saving, time saving, sustainability/environmental and/or wellbeing."
            className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
          />
        </div>

        <div className="flex justify-end gap-4">
          <Button buttonColour="bg-AlburyCoral" onClick={handleCancel}>
            Cancel
          </Button>
          <Button buttonColour="bg-AlburyAqua" onClick={handleSubmit}>
            Submit
          </Button>
        </div>
      </div>

      {/* Modal for confirmation */}
      <Modal
        header="Cancel"
        body="Are you sure you want to cancel this idea submission? All changes will be lost."
        submitButtonProperties={{
          text: "Yes",
          onClick: handleConfirmCancel,
          colour: "bg-AlburyAqua",
        }}
        cancelButtonProperties={{
          text: "No",
          onClick: handleCloseModal,
          colour: "bg-AlburyCoral",
        }}
        showModal={showModal}
      ></Modal>
    </>
  );
};

export default SubmitIdeaForm;
