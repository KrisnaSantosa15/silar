"use client";

import { useState, forwardRef, useImperativeHandle, useRef } from "react";

type DeleteModalProps = {
    textMain: string;
    textSecondary: string;
    onClick?: () => void;
};

const DeleteModal = forwardRef<HTMLDialogElement, DeleteModalProps>(
    function DeleteModal(
        { textMain, textSecondary, onClick = () => {} },
        ref: any
    ) {
        const [isChecked, setIsChecked] = useState(false);
        const modalRef = useRef<HTMLDialogElement>(null);

        useImperativeHandle(ref, () => ({
            showModal() {
                if (modalRef.current) {
                    modalRef.current.showModal();
                }
            },
            close() {
                if (modalRef.current) {
                    modalRef.current.close();
                }
            },
            open: modalRef.current?.open ?? false,
            returnValue: modalRef.current?.returnValue ?? "",
            show: modalRef.current?.show ?? (() => {}),
            addEventListener: modalRef.current?.addEventListener,
            removeEventListener: modalRef.current?.removeEventListener,
            accessKey: modalRef.current?.accessKey,
            accessKeyLabel: modalRef.current?.accessKeyLabel,
            autocapitalize: modalRef.current?.autocapitalize,
        }));

        return (
            <dialog
                className="modal modal-bottom sm:modal-middle"
                ref={modalRef}
            >
                <div className="modal-box rounded-lg p-4">
                    <div className="h-14 w-14 flex justify-center items-center rounded-full bg-red-100 mb-2">
                        <div className="h-10 w-10 flex justify-center items-center rounded-full bg-red-200">
                            <span className="material-symbols-outlined text-red-800">
                                error
                            </span>
                        </div>
                    </div>
                    <h3 className="font-semibold tracking-tight">{textMain}</h3>
                    <p className="py-2 text-gray-400 text-sm">
                        {textSecondary}
                    </p>
                    <div className="form-control">
                        <label className="label cursor-pointer p-0 gap-2 !justify-start w-fit">
                            <input
                                type="checkbox"
                                className="checkbox checkbox-error [--chkfg:white] checkbox-sm rounded-lg"
                                checked={isChecked}
                                onChange={() => setIsChecked(!isChecked)}
                            />
                            <span className="label-text text-gray-400">
                                I know what I&apos;m doing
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
                                className={`btn ${
                                    isChecked ? "btn-error" : "btn-disabled"
                                } py-2 px-3 text-sm h-fit min-h-fit text-white`}
                                onClick={onClick}
                                disabled={!isChecked}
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
    }
);

DeleteModal.displayName = "DeleteModal";

export default DeleteModal;
