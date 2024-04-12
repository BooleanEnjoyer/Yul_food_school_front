"use client";
import { useEffect, useState } from 'react';
import QRCode from "react-qr-code";
import { Pie } from 'react-chartjs-2';
import { faBasketShopping, faBars } from '@fortawesome/free-solid-svg-icons';
import { pushToCart } from "@/app/services/cartService";
import {
	Chart as ChartJS,
	ArcElement,
	Tooltip,
	Legend
} from 'chart.js';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import useOrderDetails from '@/app/hooks/useOrderDetailsModal';

// Registering the components
ChartJS.register(ArcElement, Tooltip, Legend);


type Allergen = {
	id: number;
	name: string;
}

type Ingredient = {
	id: number;
	name: string;
	description: string,
}


interface OfferDetailsProps {
	id: number,
	name: string,
	description: string,
	imagePath: string,
	price: number,
	weight: number;
	calories: number;
	carbs: number;
	protein: number;
	fats: number;
	fiber: number;
	allergens: Allergen[];
	ingredients: Ingredient[];
	addToCart: boolean;
}

const OfferDetails: React.FC<OfferDetailsProps> = ({ id, imagePath, name, price, weight,
	description,
	allergens,
	calories,
	carbs,
	protein,
	fats,
	fiber,
	ingredients,
	addToCart }) => {
	const totalGrams = carbs + protein + fats + fiber;
	const carbsPercentage = (carbs / totalGrams) * 100;
	const proteinPercentage = (protein / totalGrams) * 100;
	const fatsPercentage = (fats / totalGrams) * 100;
	const fiberPercentage = (fiber / totalGrams) * 100;

	const [showAllAllergens, setShowAllAllergens] = useState(false);
	const handleShowAllAllergens = () => {
		setShowAllAllergens(!showAllAllergens);
	};
	const [showAllIngredients, setShowAllIngredients] = useState(false);
	const handleShowAllIngredients = () => {
		setShowAllIngredients(!showAllIngredients);
	};

	const displayedIngredients = showAllIngredients ? ingredients : ingredients.slice(0, 3);
	const displayedAllergens = showAllAllergens ? allergens : allergens.slice(0, 3);
	const pieChartData = {
		labels: ['Carbs', 'Fats', 'Protein', 'Fiber'],
		datasets: [{
			data: [carbsPercentage, fatsPercentage, proteinPercentage, fiberPercentage],
			backgroundColor: [
				'rgba(245, 76, 32, 0.5)',
				'rgba(47, 76, 221, 0.5)',
				'rgba(43, 193, 85, 0.5)',
				'rgba(255, 215, 0, 0.5)'
			],
			borderColor: [
				'rgba(245, 76, 32, 0.5)',
				'rgba(47, 76, 221, 0.5)',
				'rgba(43, 193, 85, 0.5)',
				'rgba(255, 215, 0, 0.5)'
			],
			borderWidth: 1,
		}],
	};

	const pieChartOptions = {
		responsive: true,
		maintainAspectRatio: false,
		plugins: {
			legend: {
				display: false,
				// position: "right",
				// labels: {
				//     usePointStyle: true,
				//     pointStyle: 'circle',
				//     padding: 20
				// }
			},
		}
	};
	const productData = {
		id,
		name,
		description,
		imagePath,
		price,
		weight,
		calories,
		carbs,
		protein,
		fats,
		fiber,
		allergens,
		ingredients,
	};
	const useOrderDetailsModal = useOrderDetails();

	return (
			<div className="container-fluid">
				<div className="row">
					<div className="col-lg-12">
						<div className="card">
							<div className="card-body">
								<div className="row">
									<div className="col-xl-3 col-lg-6  col-md-6 col-xxl-5 ">
										<img src={imagePath} alt={name} className="product-image" />
									</div>
									<div className="col-xl-9 col-lg-6  col-md-6 col-xxl-7 col-sm-12">
										<div className="product-detail-content">
											<div className="new-arrival-content pr">
												<div className="row">
													<div className="col-6  mt-3 align-bottom mb-0 ">
														<h4>{name}</h4>
													</div>
													{addToCart ?
														<div className="col-6 pe-0 text-end">
															<button
																onClick={useOrderDetailsModal.onOpen}
																className="btn btn-primary w-space-no fs-16 justify-content-center me-3"
															>
																<span>Add to cart</span>
																<FontAwesomeIcon icon={faBasketShopping} className="ms-3" />
															</button>
														</div>
														: ''}
													<div className="d-table mb-2">
														<p className="price float-start d-block">{price.toFixed(2)} zł
															<span className="item font-w100"> /{weight}g </span>
														</p>
													</div>
													<p className="text-black">Ingredients:&nbsp;&nbsp;
														{ingredients && ingredients.length > 0 ?
															<>
																{displayedIngredients.map(tag => (
																	<span key={tag.id}
																		className={`badge badge-info light me-1 my-1`}>{tag.name}</span>
																))}
																{ingredients && ingredients.length > 3 && (
																	<button onClick={handleShowAllIngredients}
																		className={`badge badge-rounded badge-outline-info me-1`}>
																		{showAllIngredients ? 'Show Less' : 'Show All'}
																	</button>
																)}
															</>
															: <span className="badge badge-info light">None</span>
														}
													</p>
													<p className="text-black">Allergens:&nbsp;&nbsp;
														{allergens && allergens.length > 0 ?
															<>
																{displayedAllergens.map(tag => (
																	<span key={tag.id}
																		className={`badge badge-info light me-1 my-1`}>{tag.name}</span>
																))}
																{allergens && allergens.length > 3 && (
																	<button onClick={handleShowAllAllergens}
																		className={`badge badge-rounded badge-outline-info me-1`}>
																		{showAllAllergens ? 'Show Less' : 'Show All'}
																	</button>
																)}
															</>
															: <span className="badge badge-info light">None</span>
														}
													</p>
													<p className="text-content mb-3">{description}</p>
												</div>
												<div className="row">
													<div className="col-5">
														<div className='pie-chart-container' style={{ height: '100%', width: '100%' }}>
															<Pie data={pieChartData} options={pieChartOptions}></Pie>
														</div>
													</div>
													<div className="col-7">
														<div className="text-content fs-15"><span
															className="text-black">Calories: </span>{calories} kcal
														</div>
														<div className="mt-4">
															<div className="row fs-13">
																<div className="col-6 ps-2 pe-1">
																	<div><i
																		className="fi fi-ss-bullet text-chart-red fs-18"></i> {carbs}g
																		Carbs
																	</div>
																	<div className="mt-3"><i
																		className="fi fi-ss-bullet text-chart-green fs-18"></i> {protein}g
																		Protein
																	</div>
																</div>
																<div className="col-6 ps-0 pe-1">
																	<div><i
																		className="fi fi-ss-bullet text-chart-blue fs-18"></i> {fats}g
																		Fats
																	</div>
																	<div className="mt-3"><i
																		className="fi fi-ss-bullet text-chart-yellow fs-18"></i> {fiber}g
																		Fiber
																	</div>
																</div>
															</div>
														</div>
													</div>
												</div>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
	)
}

export default OfferDetails;
