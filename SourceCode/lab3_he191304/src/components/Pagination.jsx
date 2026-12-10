import { Pagination as BootstrapPagination } from "react-bootstrap";

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  return (
    <nav aria-label="Student list pages" className="student-pagination mt-4">
      <BootstrapPagination className="mb-0 flex-wrap justify-content-center">
        <BootstrapPagination.Prev disabled={currentPage === 1} onClick={() => onPageChange(currentPage - 1)}>
          Previous
        </BootstrapPagination.Prev>
        {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
          <BootstrapPagination.Item
            key={page}
            active={page === currentPage}
            aria-label={`Page ${page}`}
            onClick={() => onPageChange(page)}
          >
            {page}
          </BootstrapPagination.Item>
        ))}
        <BootstrapPagination.Next disabled={currentPage === totalPages} onClick={() => onPageChange(currentPage + 1)}>
          Next
        </BootstrapPagination.Next>
      </BootstrapPagination>
      <p className="small text-body-secondary mb-0" aria-live="polite">
        Page {currentPage} of {totalPages}
      </p>
    </nav>
  );
};

export default Pagination;
