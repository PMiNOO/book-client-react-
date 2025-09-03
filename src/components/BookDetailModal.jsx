const BookDetailModal = ({ book, onClose }) => {
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!book) return null;

  return (
    <div className="modal" onClick={handleBackdropClick}>
      <div className="modal-content">
        <span className="close" onClick={onClose}>&times;</span>
        <h2>도서 상세 정보</h2>
        <div className="detail-info">
          <div className="detail-section">
            <h3>기본 정보</h3>
            <div className="detail-item">
              <span className="detail-label">제목:</span>
              <span className="detail-value">{book.title}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">저자:</span>
              <span className="detail-value">{book.author}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">ISBN:</span>
              <span className="detail-value">{book.isbn}</span>
            </div>
             <div className="detail-item">
              <span className="detail-label">가격:</span>
              <span className="detail-value">{book.price ? `${book.price.toLocaleString()}원` : '-'}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">출간일:</span>
              <span className="detail-value">{book.publishDate || '-'}</span>
            </div>
          </div>

          {book.detail ? (
            <div className="detail-section">
              <h3>상세 정보</h3>
              <div className="detail-item">
                <span className="detail-label">설명:</span>
                <span className="detail-value" style={{ whiteSpace: 'pre-wrap' }}>{book.detail.description || '-'}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">언어:</span>
                <span className="detail-value">{book.detail.language || '-'}</span>
              </div>
               <div className="detail-item">
                <span className="detail-label">페이지 수:</span>
                <span className="detail-value">{book.detail.pageCount ? `${book.detail.pageCount}쪽` : '-'}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">출판사:</span>
                <span className="detail-value">{book.detail.publisher || '-'}</span>
              </div>
               <div className="detail-item">
                <span className="detail-label">에디션:</span>
                <span className="detail-value">{book.detail.edition || '-'}</span>
              </div>
              {book.detail.coverImageUrl && (
                <div className="detail-item">
                  <span className="detail-label">표지:</span>
                  <span className="detail-value">
                    <img src={book.detail.coverImageUrl} alt={`${book.title} cover`} className="cover-image" />
                  </span>
                </div>
              )}
            </div>
          ) : (
             <div className="detail-section">
                <p>상세 정보가 등록되지 않았습니다.</p>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookDetailModal;