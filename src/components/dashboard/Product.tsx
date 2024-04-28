"use client";


import ProductDetailsForm from "@/components/dashboard/ProductDetailsForm";
import RecipeInformationInputForm from "@/components/dashboard/RecipeInformationInputForm";
import Select from "react-select";

interface MealProps {
}

const Product: React.FC<MealProps> = () => {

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
        <>
            <div className="card">
                <div className="d-xl-flex flex-xl-row card-body">
                    <div className="col-12 col-lg-6">
                        <div className="d-flex justify-content-center ">
                            <img src={"https://images.pexels.com/photos/3026801/pexels-photo-3026801.jpeg"}
                                 alt={"Product"}
                                 className="productImage" width={"500"}/>
                        </div>
                        <div className="text-center mt-3">
                            <button type="button" className="btn btn-outline-info">Upload image</button>
                        </div>
                        <div className="card-body">
                            <div className="basic-form">
                                <form>
                                    <fieldset>
                                        <div className="row">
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
                    </div>
                    <div className="col-12 col-lg-6">
                        <div>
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
                            <div className="text-center mt-3">
                                <button type="button" className="btn btn-primary">Save product</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Product;
