export default function Pagination({ page, hasMore, onPrev, onNext }) {
  return (
    <nav>
      <ul className="pagination justify-content-center mb-0">
        <li className={`page-item ${page === 1 ? 'disabled' : ''}`}>
          <button className="page-link" onClick={onPrev}>Önceki</button>
        </li>
        <li className="page-item disabled">
          <span className="page-link">{page}</span>
        </li>
        <li className={`page-item ${!hasMore ? 'disabled' : ''}`}>
          <button className="page-link" onClick={onNext}>Sonraki</button>
        </li>
      </ul>
    </nav>
  );
}
