type Props = {
  page: number;
  totalPages: number;

  onPrevious: () => void;

  onNext: () => void;
};

export default function Pagination({
  page,
  totalPages,
  onPrevious,
  onNext,
}: Props) {

  return (

    <div
      className="
      mt-6
      flex
      items-center
      justify-between
      "
    >

      <button
        onClick={onPrevious}
        disabled={page === 1}
      >
        Previous
      </button>

      <span>

        Page {page} of {totalPages}

      </span>

      <button
        onClick={onNext}
        disabled={page === totalPages}
      >
        Next
      </button>

    </div>

  );

}