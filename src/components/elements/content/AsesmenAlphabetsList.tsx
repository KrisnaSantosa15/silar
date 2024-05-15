const AssemenAlphabetsList = () => {
    return (
        <div className="border border-gray-300 rounded-lg p-3 my-3">
            <div className="flex justify-between items-center mb-3">
                <p className="text-header">Alphabets</p>
                {/* <div className="w-full flex justify-end">
                    <button
                        type="button"
                        className="btn z-10 w-6 h-6 !min-h-fit p-0 flex justify-center items-center bg-white text-black transition-colors duration-200 ease-in-out cursor-pointer pointer-events-auto hover:bg-gray-200 sm:h-8 sm:w-8"
                    >
                        <i className="material-symbols-outlined pointer-events-none !text-lg !leading-4 sm:!text-2xl">
                            more_horiz
                        </i>
                    </button>
                </div> */}
            </div>
            <p className="text-gray-600">Alphabets Activity</p>
            <div className="overflow-x-auto">
                <table className="table">
                    <thead>
                        <tr className="bg-cyan-50">
                            <th>#</th>
                            <th>Date</th>
                            <th>Alphabet</th>
                            <th>Duration</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className="hover">
                            <th>1</th>
                            <td>Cy Ganderton</td>
                            <td>Quality Control Specialist</td>
                            <td>Blue</td>
                        </tr>
                        <tr className="hover">
                            <th>2</th>
                            <td>Hart Hagerty</td>
                            <td>Desktop Support Technician</td>
                            <td>Purple</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div className="my-2" />
            <p className="text-gray-600">Assessment</p>
            <div className="overflow-x-auto">
                <table className="table">
                    <thead>
                        <tr className="bg-cyan-50">
                            <th>#</th>
                            <th>Date</th>
                            <th>Alphabet</th>
                            <th>Result</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className="hover">
                            <th>1</th>
                            <td>Cy Ganderton</td>
                            <td>Quality Control Specialist</td>
                            <td>Blue</td>
                        </tr>
                        <tr className="hover">
                            <th>2</th>
                            <td>Hart Hagerty</td>
                            <td>Desktop Support Technician</td>
                            <td>Purple</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <div className="flex justify-center mt-3">
                <div className="join">
                    <button className="join-item btn-sm h-10 btn">«</button>
                    <button className="join-item btn-sm h-10 btn">1</button>
                    <button className="join-item btn-sm h-10 btn btn-primary text-white">
                        2
                    </button>
                    <button className="join-item btn-sm h-10 btn">3</button>
                    <button className="join-item btn-sm h-10 btn">4</button>
                    <button className="join-item btn-sm h-10 btn">»</button>
                </div>
            </div>
        </div>
    );
};

export default AssemenAlphabetsList;
