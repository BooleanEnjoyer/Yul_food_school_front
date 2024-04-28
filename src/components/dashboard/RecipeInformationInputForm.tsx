"use client";

import Select from 'react-select';

interface RecipeInformationInputFormProps {
    // address: string;
    // phone: string;
    // nip: string;
    // isDisabled?: boolean;
    // isLicense?: boolean;
    // licenseValidDate?: string;
}

const RecipeInformationInputForm: React.FC<RecipeInformationInputFormProps> = () => {

    const options = [
        { value: 'chocolate', label: 'Chocolate' },
        { value: 'strawberry', label: 'Strawberry' },
        { value: 'vanilla', label: 'Vanilla' }
    ]
    // State hooks for each input
    // const [addressValue, setAddressValue] = useState(address);
    // const [phoneValue, setPhoneValue] = useState(phone);
    // const [nipValue, setNipValue] = useState(nip);
    //
    // // Event handlers for each input
    // const handleAddressChange = (e: React.ChangeEvent<HTMLInputElement>) => setAddressValue(e.target.value);
    // const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => setPhoneValue(e.target.value);
    // const handleNipChange = (e: React.ChangeEvent<HTMLInputElement>) => setNipValue(e.target.value);

    return (
        <div className="card-body">
            <div className="basic-form">
                <form>
                    <fieldset>
                        <div className="row">
                            <div className="mb-2 col-md-12">
                                <label className="form-label">Title</label>
                                <input type="text" className="form-control"/>
                            </div>
                            <div className="mb-3 col-md-12">
                                <label className="form-label">Description</label>
                                <textarea className="form-control" rows={9} cols={40} id="comment"></textarea>
                            </div>
                            <div className="mb-2 col-md-12">
                                <label className="form-label">Price</label>
                                <input type="text" className="form-control"/>
                            </div>
                            <div className="mb-3 col-md-12">
                                <label className="form-label">Weight</label>
                                <input type="tel" className="form-control"/>
                            </div>
                        </div>
                    </fieldset>
                </form>
            </div>

        </div>

    )
}

export default RecipeInformationInputForm;
