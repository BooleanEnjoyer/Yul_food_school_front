"use client";

import dynamic from 'next/dynamic';
import {useCallback, useMemo, useState} from 'react';
import Select from "react-select";

interface ProductDetailsFormProps {
    initialIngredients?: Array<{ value: string, label: string }>;
    initialAllergens?: Array<{ value: string, label: string }>;
    initialCalories?: string;
    initialCarbohydrates?: string;
    initialFats?: string;
    initialProtein?: string;
    initialFiber?: string;
}

const ProductDetailsForm: React.FC<ProductDetailsFormProps> = ({
                                                                   initialIngredients = [],
                                                                   initialAllergens = [],
                                                                   initialCalories = '',
                                                                   initialCarbohydrates = '',
                                                                   initialFats = '',
                                                                   initialProtein = '',
                                                                   initialFiber = ''
                                                               }) => {

    // State hooks for each input
    const [ingredients, setIngredients] = useState(initialIngredients);
    const [allergens, setAllergens] = useState(initialAllergens);
    const [calories, setCalories] = useState(initialCalories);
    const [carbohydrates, setCarbohydrates] = useState(initialCarbohydrates);
    const [fats, setFats] = useState(initialFats);
    const [protein, setProtein] = useState(initialProtein);
    const [fiber, setFiber] = useState(initialFiber);


    const options1 = [
        {value: 'chocolate', label: 'Chocolate'},
        {value: 'strawberry', label: 'Strawberry'},
        {value: 'vanilla', label: 'Vanilla'}
    ]
    const options = [
        {value: 'chocolate', label: 'Chocolate'},
        {value: 'strawberry', label: 'Strawberry'},
        {value: 'vanilla', label: 'Vanilla'}
    ]

    return (
        <div className="card-body">
            <div className="basic-form">
                <form>
                    <fieldset>
                        <div className="row">
                            {/*<div className="mb-2 col-md-12">*/}
                            {/*    <label className="form-label">Price</label>*/}
                            {/*    <input type="text" className="form-control"/>*/}
                            {/*</div>*/}
                            {/*<div className="mb-3 col-md-12">*/}
                            {/*    <label className="form-label">Weight</label>*/}
                            {/*    <input type="tel" className="form-control"/>*/}
                            {/*</div>*/}
                            <div className="mb-3 col-md-12">
                                <label className="form-label">Ingredients</label>
                                <Select options={options} closeMenuOnSelect={false} isMulti/>
                            </div>
                            <div className="mb-3 col-md-12">
                                <label className="form-label">Allergens</label>
                                <Select options={options1} closeMenuOnSelect={false} isMulti/>
                            </div>

                            <div>
                                <div>
                                    <div className="mb-2">Nutritional Values</div>
                                    <div className="row ms-3">
                                        <div className="mb-3 col-md-12">
                                            <label className="form-label">Calories</label>
                                            <input type="text" className="form-control"/>
                                        </div>
                                        <div className="mb-3 col-6">
                                            <label className="form-label">Carbohydrates</label>
                                            <input type="text" className="form-control"/>
                                        </div>
                                        <div className="mb-3 col-6">
                                            <label className="form-label">Fats</label>
                                            <input type="text" className="form-control"/>
                                        </div>
                                        <div className="mb-3 col-6">
                                            <label className="form-label">Protein</label>
                                            <input type="text" className="form-control"/>
                                        </div>
                                        <div className="mb-3 col-6">
                                            <label className="form-label">Fiber</label>
                                            <input type="text" className="form-control"/>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </fieldset>
                </form>
            </div>

        </div>

    )
}

export default ProductDetailsForm;
