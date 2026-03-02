import { usePagination } from "../hooks/usePagination";

const PaginationDemo = () => {
  const totalItems = 123;
  const itemsPerPage = 10;

  const items = Array.from({ length: totalItems }, (_, i) => `Item ${i + 1}`);

  const {
    currentPage,
    totalPages,
    startIndex,
    endIndex,
    itemsOnCurrentPage,
    nextPage,
    prevPage,
    setPage,
    canNextPage,
    canPrevPage,
  } = usePagination({ totalItems, itemsPerPage });

  const currentItems = items.slice(startIndex, endIndex + 1);

  return (
    <div>
      <h2>Pagination Demo</h2>

      {currentItems.map((item) => (
        <div key={item}>{item}</div>
      ))}

      <button onClick={prevPage} disabled={!canPrevPage}>
        Previous
      </button>

      <span>
        {" "}
        Page {currentPage} of {totalPages}{" "}
      </span>

      <button onClick={nextPage} disabled={!canNextPage}>
        Next
      </button>

      <p>
        Showing items {startIndex + 1} - {endIndex + 1} (Total on this page:{" "}
        {itemsOnCurrentPage})
      </p>

      <div>
        {Array.from({ length: totalPages }, (_, i) => (
          <button key={i} onClick={() => setPage(i + 1)}>
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
};

export default PaginationDemo;