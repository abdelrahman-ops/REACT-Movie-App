import React from "react";
import { Pagination } from "react-bootstrap";

const PaginationComponent = ({ page, setPage, totalPages }) => {
  const pages = [];
  const maxPagesToShow = 5;
  const startPage = Math.max(1, page - 2);
  const endPage = Math.min(totalPages, startPage + maxPagesToShow - 1);

  for (let i = startPage; i <= endPage; i++) {
    pages.push(
      <Pagination.Item key={i} active={i === page} onClick={() => setPage(i)}>
        {i}
      </Pagination.Item>
    );
  }

  return (
    <Pagination className="justify-content-center my-3">
      <Pagination.Prev onClick={() => setPage(page - 1)} disabled={page === 1} />
      {pages}
      <Pagination.Next onClick={() => setPage(page + 1)} disabled={page === totalPages} />
    </Pagination>
  );
};

export default PaginationComponent;
