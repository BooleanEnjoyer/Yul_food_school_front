import { faUser, faCartShopping, faGraduationCap, faBuildingColumns, faHandDots, faBowlFood, faBoxOpen, faCarrot, faCheck, faSpinner, faUsers } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

interface AdminStatsProps {
    user: string;
    count: string;
}

const AdminStats: React.FC<AdminStatsProps> = ({ user, count }) => {
    const transformUser = (user: string): string => {
        if (user.includes("orders")) {
            // Split the string based on camelCase and add spaces
            return user.replace("Count", "").replace("Total", "").replace(/([a-z])([A-Z])/g, '$1 $2').toLowerCase();
        }
        // Assuming the format is always "{role}Count"
        return user.replace("Count", "");
    };

    let content;
    const transformedUser = transformUser(user);

    switch (transformedUser) {
        case 'parents':
            content = <FontAwesomeIcon icon={faUser} />;
            break;
        case 'caterings':
            content = <FontAwesomeIcon icon={faCartShopping} />;
            break;
        case 'students':
            content = <FontAwesomeIcon icon={faGraduationCap} />;
            break;
        case 'schools':
            content = <FontAwesomeIcon icon={faBuildingColumns} />;
            break;
        case 'allergens':
            content = <FontAwesomeIcon icon={faHandDots} />;
            break;
        case 'meals':
            content = <FontAwesomeIcon icon={faBowlFood} />;
            break;
        case 'ingredients':
            content = <FontAwesomeIcon icon={faCarrot} />
            break;
        case 'orders in progress':
            content = <FontAwesomeIcon icon={faSpinner} />
            break;
        case 'orders completed':
            content = <FontAwesomeIcon icon={faCheck} />
            break;
        case 'orders':
            content = <FontAwesomeIcon icon={faBoxOpen} />
            break;
        default:
            content = <FontAwesomeIcon icon={faUsers} />;
    }

    return (
            <div key={user} className="col-xl-4 col-xxl-4 col-lg-6 col-md-6 col-sm-6">
                <div className="widget-stat card">
                    <div className="card-body p-5">
                        <div className="media ai-icon d-flex">
                            <span className="me-3 bgl-primary text-primary">
                                {content}
                            </span>
                            <div className="media-body">
                                <h3 className="mb-0 text-black"><span className="counter ms-0">{count ? count:0 }</span></h3>
                                <p className="mb-0">Total {transformedUser}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
    );
};

export default AdminStats;
