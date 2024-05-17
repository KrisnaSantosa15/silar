type DeleteClassTypes = {
    ref: any;
    textMain: string;
    textSecondary: string;
    onClick?: () => void;
};

const DeleteModal = ({
    ref,
    textMain,
    textSecondary,
    onClick = () => {},
}: DeleteClassTypes) => {
    return (
        <dialog className="modal modal-bottom sm:modal-middle" ref={ref}>
            <div className="modal-box rounded-lg p-4">
                <div className="h-14 w-14 flex justify-center items-center rounded-full bg-red-100 mb-2">
                    <div className="h-10 w-10 flex justify-center items-center rounded-full bg-red-200">
                        <span className="material-symbols-outlined text-red-800">
                            error
                        </span>
                    </div>
                </div>
                <h3 className="font-semibold tracking-tight">{textMain}</h3>
                <p className="py-2 text-gray-400 text-sm">{textSecondary}</p>
                <div className="form-control">
                    <label className="label cursor-pointer p-0 gap-2 !justify-start w-fit">
                        <input
                            type="checkbox"
                            className="checkbox checkbox-error [--chkfg:white] checkbox-sm rounded-lg"
                        />
                        <span className="label-text text-gray-400">
                            I know what i&apos;m doing
                        </span>
                    </label>
                </div>
                <div className="modal-action">
                    <form method="dialog">
                        <button
                            type="submit"
                            className="btn py-2 px-3 text-sm h-fit min-h-fit me-2"
                        >
                            Cancel
                        </button>
                        <button
                            type="button"
                            className="btn btn-error py-2 px-3 text-sm h-fit min-h-fit text-white"
                            onClick={onClick}
                        >
                            Delete
                        </button>
                    </form>
                </div>
            </div>
            <form method="dialog" className="modal-backdrop">
                <button type="submit">close</button>
            </form>
        </dialog>
    );
};

export default DeleteModal;
