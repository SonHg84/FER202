import { Pagination as BootstrapPagination } from "react-bootstrap";

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  return (
    <nav
      className="student-pagination mt-4 moveCenter"
    >
      <BootstrapPagination className="mb-0 flex-wrap justify-content-center">
        <BootstrapPagination.Item
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
        >
          Previous
        </BootstrapPagination.Item>
        {Array.from({ length: totalPages }, (_, index) => index + 1).map(
          (page) => (
            <BootstrapPagination.Item
              key={page}
              active={page === currentPage}
              aria-current={page === currentPage ? "page" : undefined}
              aria-label={`Page ${page}`}
              onClick={() => onPageChange(page)}
            >
              {page}
            </BootstrapPagination.Item>
          ),
        )}
        <BootstrapPagination.Item
          disabled={currentPage === totalPages}
          onClick={() => onPageChange(currentPage + 1)}
        >
          Next
        </BootstrapPagination.Item>
      </BootstrapPagination>
      <p className="small text-body-secondary mb-0" aria-live="polite">
        Page {currentPage} of {totalPages}
      </p>
    </nav>
  );
};

export default Pagination;
