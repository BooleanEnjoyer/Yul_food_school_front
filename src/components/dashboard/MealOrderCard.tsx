"use client";

import React from 'react';

interface MealOrderCardProps {
    mealOrderId: number;
    productName: string;
    imageUrl: string;
    description: string;
    state: string;
    onCheckboxChange: (id: number, isChecked: boolean) => void;
    canBeReleased: boolean;
}

const MealOrderCard: React.FC<MealOrderCardProps> = ({
                                                         mealOrderId,
                                                         productName,
                                                         imageUrl,
                                                         description,
                                                         state,
                                                         onCheckboxChange,
                                                         canBeReleased,
                                                     }) => {
    const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        onCheckboxChange(mealOrderId, event.target.checked);
    };

    return (
        <div className="card">
            <div className="card-header">
                <div className="form-check">
                    <input className="form-check-input" type="checkbox" value="" id="flexCheckDefault"
                           disabled={!canBeReleased}
                           checked={canBeReleased}
                           onChange={handleCheckboxChange}
                    />
                    <label className="form-check-label" htmlFor="flexCheckDefault">
                        {/*depending on state show different text*/}
                        {state === 'ACCEPTED' && 'Order accepted by catering'}
                        {state === 'IN_PREPARATION' && 'In preparation by catering'}
                        {state === 'READY_FOR_DELIVERY' && 'Preparing for delivery to school'}
                        {state === 'IN_DELIVERY' && 'In delivery to school'}
                        {state === 'RECEIVED' && 'Available for release'}
                    </label>
                </div>
            </div>
            <div className="card-body">
                <div className="row">
                    <div className="col-6">
                        <img src={imageUrl} alt={productName} className="product-image"/>
                    </div>
                    <div className="col-6">
                        <h4>#{mealOrderId}: {productName}</h4>
                        <p>{description}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default MealOrderCard;