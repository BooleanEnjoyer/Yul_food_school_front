"use client";

interface TableNavigateHeader {

}

const TableNavigateHeader: React.FC<TableNavigateHeader> = () => {

    return (

        <div className="row justify-content-start">
            <div className="col-xl-4 mt-4 mb-3 ms-4 d-flex">
                <button type="button" className="btn btn-primary light svg-btn me-2">
                    <span className="fs-16">Add child</span>
                </button>
                <button type="button" className="btn btn-primary light svg-btn">
                    <i className="fi fi-rr-file-import"></i>
                    <span className="fs-16 ms-3">Import</span>
                </button>
            </div>
        </div>

    )
}

export default TableNavigateHeader;
