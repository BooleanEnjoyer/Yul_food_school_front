'use client';
import Modal from "./Modal";
import { useEffect, useRef, useState } from "react";
import useConfigModal from "@/app/hooks/useConfigModal";
import toast from "react-hot-toast";
import { validateDays, validateSelection } from "../validation/cateringModalValidation";
import { getConfig, getConfigurations, updateConfiguration } from "../services/adminService";
import Select from 'react-select';
interface AdminConfiguration {
  recommenderType: string,
  numberOfDaysForRisingPopularityRecommender: string,
}

interface AvailableRecommenders {
  recommenderTypes: string[],
}

interface RecommenderTypeOption {
    id: number,
    recommender: string,
}

type OptionType = { id: number, value: string, label: string };
const ConfigModal = () => {

  const useConfigChange = useConfigModal();
  const [isLoading, setIsLoading] = useState(false);
  const [recommenders, setRecommendenders] = useState<RecommenderTypeOption[]>([]);
  const [options, setOptions] = useState<OptionType[]>([]);
  const [selectedOption, setSelectedOption] = useState<OptionType | null>(null);
  const [days, setDays] = useState('');
  const [daysError, setDaysError] = useState<string>();
  const [selectionError, setSelectionError] = useState<string>();
  const getAll = async () => {
    try {
      const token = localStorage.getItem('token');
      if (token) {
        const configurationsData: AvailableRecommenders = await getConfigurations(token);
        console.log(configurationsData);

        const fetchedRecommenders = configurationsData.recommenderTypes.map(
          (recommender: string, index: number) => ({
            id: index,
            recommender,
          })
        );

        setRecommendenders(fetchedRecommenders);

        const fetchedOptions = configurationsData.recommenderTypes.map(
          (r: string, index: number) => ({
            id: index,
            value: r,
            label: r.replace(/_/g, ' ').replace(/\w\S*/g, (w: string) => w.toLowerCase()).charAt(0).toUpperCase() + r.replace(/_/g, ' ').replace(/\w\S*/g, (w: string) => w.toLowerCase()).slice(1),
          })
        );
        setOptions(fetchedOptions);
        const selectedConfig = await getConfig(token);
        console.log(selectedConfig);
        setDays(selectedConfig.numberOfDaysForRisingPopularityRecommender);
        // Find the selected option from options array
        const selectedOptionFromOptions = fetchedOptions.find(
            (option: OptionType) => option.value === selectedConfig.recommenderType
            );

        // Set the selectedOption if found
        if (selectedOptionFromOptions) {
          setSelectedOption(selectedOptionFromOptions);
        }
        console.log(selectedOptionFromOptions);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };


  useEffect(() => {
    if (useConfigChange.isOpen) {
      getAll();
    }

  }, [useConfigChange.isOpen]);


  const handleDaysChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setDays(e.target.value);
    console.log(days)
    setDaysError(validateDays(e.target.value));
  }

  const resetErrors = () => {
    setDaysError(undefined);
    setSelectionError(undefined)
  }

  const isValid = () => {
    resetErrors();
    setDaysError(days);
    setSelectionError(selectedOption?.value || undefined);
    return !(daysError);
  }

  const handleSubmit = async () => {
    resetErrors();
    const errorResults = {
      daysError: validateDays(days),
      selectionError: validateSelection(selectedOption?.value ?? '')
    };


    const isFormValid = !Object.values(errorResults).some(error => error);

    setDaysError(validateDays(days));
    setSelectionError(validateSelection(selectedOption?.value ?? ''));

    if (!isFormValid) {
      console.log("Form is not valid");
      return;
    }
    console.log("days", parseInt(days))
    const confData = {
      recommenderType: selectedOption?.value || '', // Use an empty string as a default value
      numberOfDaysForRisingPopularityRecommender: parseInt(days)
    };

    try {
      const token = localStorage.getItem('token');
      console.log(confData);
      console.log(token)
      if (token && confData) {
        const response = await updateConfiguration(token, confData);
        console.log(response);
        toast.success(`Recommender has been changed to ${selectedOption?.label}`);
        setTimeout(() => {
          window.location.reload();
      }, 1000);
      }
    } catch (error) {
      toast.error(`Error ${error}`)
      console.error(error);
    } finally {
      console.log(daysError);
      useConfigChange.onClose()
    }
  };
  const handleOptionSelect = (option: OptionType) => {
    setSelectedOption(option);
    setOptions(prevPositions => {
      const isExisting = prevPositions.some(position => position.value === option.value);
      if (!isExisting) {
        return [...prevPositions, option];
      }
      return prevPositions;
    });
  };
  const bodyContent = (
    <>
      <div className="card">
        <div className="card-body">
          <div className="basic-form">
            <form className="needs-validation novalidate">
              <div className="row mb-5">
                <div className="col-md-6 col-12">
                  <label htmlFor="configureSelection" className="form-label">Choose order of presenting your offers:</label>
                  <Select
                    id="productSelection"
                    options={options}
                    className="basic-multi-select"
                    classNamePrefix="select"
                    onChange={e => handleOptionSelect(e as OptionType)}
                    value={selectedOption}
                  />
                </div>
                <div className="col-md-6 col-12">
                  <label htmlFor="configureInput" className="form-label">Choose amount of days for order:</label>
                  <input
                    type="text"
                    className={`form-control ${daysError ? 'is-invalid' : ''}`}
                    value={days}
                    onChange={handleDaysChange}
                  />
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );

  return (
    <Modal
      disabled={isLoading}
      isOpen={useConfigChange.isOpen}
      title="Change configuration"
      actionLabel="Submit"
      onClose={useConfigChange.onClose}
      onSubmit={handleSubmit}
      body={bodyContent}
      secondaryAction={true}
      secondaryActionLabel="Cancel"
      size="xl"
    />
  )
}

export default ConfigModal;
