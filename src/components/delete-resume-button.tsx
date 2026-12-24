
"use client";

import { useState } from "react";
import { Trash2, X, AlertTriangle, LoaderCircle } from "lucide-react";

type DeleteResumeButtonProps = {
  resumeId: string;
  title: string;
  action: (formData: FormData) => void | Promise<void>;
};

export default function DeleteResumeButton({
  resumeId,
  title,
  action,
}: DeleteResumeButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="flex items-center justify-center rounded-xl border border-red-100 px-4 py-2.5 text-red-500 transition hover:bg-red-50"
        title="Delete resume"
        aria-label={`Delete ${title}`}
      >
        <Trash2 size={17} />
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-resume-title"
            className="w-full max-w-md rounded-3xl bg-white p-7 shadow-2xl"
          >
            <div className="mb-5 flex items-start justify-between">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-500">
                <AlertTriangle size={27} />
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                disabled={isDeleting}
                className="rounded-xl p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
                aria-label="Close dialog"
              >
                <X size={20} />
              </button>
            </div>

            <h2
              id="delete-resume-title"
              className="mb-2 text-xl font-extrabold text-gray-900"
            >
              Delete this resume?
            </h2>

            <p className="mb-2 text-sm leading-6 text-gray-500">
              Are you sure you want to delete:
            </p>

            <p className="mb-4 break-words rounded-xl bg-gray-50 p-3 text-sm font-bold text-gray-800">
              {title}
            </p>

            <p className="mb-7 text-xs leading-5 text-red-500">
              This action cannot be undone. Your resume will be permanently
              deleted.
            </p>

            <div className="flex gap-3">
              <button
                type="button"
                disabled={isDeleting}
                onClick={() => setIsOpen(false)}
                className="flex-1 rounded-xl border border-gray-200 px-4 py-3 text-sm font-bold text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
              >
                Cancel
              </button>

              <form
                action={action}
                onSubmit={() => setIsDeleting(true)}
                className="flex-1"
              >
                <input
                  type="hidden"
                  name="resumeId"
                  value={resumeId}
                />

                <button
                  type="submit"
                  disabled={isDeleting}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-red-700 disabled:opacity-60"
                >
                  {isDeleting ? (
                    <>
                      <LoaderCircle size={17} className="animate-spin" />
                      Deleting...
                    </>
                  ) : (
                    <>
                      <Trash2 size={16} />
                      Delete Resume
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
