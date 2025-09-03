const BookTable = ({ books, onDetail, onEdit, onDelete }) => {
    const renderCell = (content) => {
        if (content === null || content === undefined || content === '') return "-";
        return <div className="truncate" title={content}>{content}</div>;
    };

  return (
    <div className="container">
      <h2>도서 목록</h2>
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>제목</th>
              <th>저자</th>
              <th>ISBN</th>
              <th>가격</th>
              <th>출간일</th>
              <th>출판사</th>
              <th>페이지</th>
              <th>액션</th>
            </tr>
          </thead>
          <tbody>
            {books.length === 0 ? (
              <tr>
                <td colSpan="9" className="empty-message">등록된 도서가 없습니다</td>
              </tr>
            ) : (
              books.map((book) => (
                <tr key={book.id}>
                  <td>{book.id}</td>
                  <td>{renderCell(book.title)}</td>
                  <td>{renderCell(book.author)}</td>
                  <td>{renderCell(book.isbn)}</td>
                  <td style={{ textAlign: 'right' }}>{book.price !== null ? book.price.toLocaleString() : '-'}</td>
                  <td style={{ textAlign: 'center' }}>{renderCell(book.publishDate)}</td>
                   <td>{renderCell(book.detail?.publisher)}</td>
                  <td style={{ textAlign: 'center' }}>{renderCell(book.detail?.pageCount)}</td>
                  <td>
                    <div className="action-buttons">
                      <button className="detail-btn" onClick={() => onDetail(book.id)}>상세</button>
                      <button className="edit-btn" onClick={() => onEdit(book.id)}>수정</button>
                      <button className="delete-btn" onClick={() => onDelete(book.id)}>삭제</button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BookTable;