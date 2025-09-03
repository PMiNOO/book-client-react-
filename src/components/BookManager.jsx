import React, { useState, useEffect, useCallback } from 'react';
import BookForm from './BookForm';
import BookSearch from './BookSearch';
import BookTable from './BookTable';
import BookDetailModal from './BookDetailModal';
import BookEditModal from './BookEditModal';
import LoadingSpinner from './common/LoadingSpinner';
import MessageContainer from './common/MessageContainer';
import './BookManager.css';

const API_BASE_URL = import.meta.env.VITE_API_URL;
const BOOKS_API_URL = `${API_BASE_URL}/books`;

const BookManager = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });
  const [selectedBook, setSelectedBook] = useState(null);
  const [editingBook, setEditingBook] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);

  const showMessage = (text, type = 'info', duration = 5000) => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: '', type: '' }), duration);
  };

  const loadAllBooks = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch(BOOKS_API_URL);
      if (!response.ok) throw new Error('도서 목록을 가져오는데 실패했습니다');
      const data = await response.json();
      setBooks(data);
    } catch (error) {
      showMessage(error.message, 'error');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAllBooks();
  }, [loadAllBooks]);

  const handleApiCall = async (url, options, successMessage) => {
      setLoading(true);
      try {
          const response = await fetch(url, options);
          if(!response.ok) {
              const errorData = await response.json();
              throw new Error(errorData.message || '요청 처리 중 오류가 발생했습니다.');
          }
          showMessage(successMessage, 'success');
          loadAllBooks();
          return true;
      } catch (error) {
          showMessage(error.message, 'error');
          return false;
      } finally {
          setLoading(false);
      }
  }

  const createBook = async (bookData) => {
    await handleApiCall(BOOKS_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(bookData),
    }, '도서가 성공적으로 등록되었습니다!');
  };

  const updateBook = async (id, bookData) => {
    const success = await handleApiCall(`${BOOKS_API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(bookData),
    }, '도서 정보가 성공적으로 수정되었습니다!');
    if(success) setShowEditModal(false);
  };

  const deleteBook = async (id) => {
    if (window.confirm('정말로 이 도서를 삭제하시겠습니까?')) {
      await handleApiCall(`${BOOKS_API_URL}/${id}`, { method: 'DELETE' }, '도서가 성공적으로 삭제되었습니다.');
    }
  };

 const showBookDetail = async (id) => {
    setLoading(true);
    try {
        const response = await fetch(`${BOOKS_API_URL}/${id}`);
        if (!response.ok) throw new Error('도서 정보를 가져오는데 실패했습니다.');
        const data = await response.json();
        setSelectedBook(data);
        setShowDetailModal(true);
    } catch (error) {
        showMessage(error.message, 'error');
    } finally {
        setLoading(false);
    }
 };

 const openEditModal = async (id) => {
    setLoading(true);
    try {
        const response = await fetch(`${BOOKS_API_URL}/${id}`);
        if (!response.ok) throw new Error('도서 정보를 가져오는데 실패했습니다.');
        const data = await response.json();
        setEditingBook(data);
        setShowEditModal(true);
    } catch (error) {
        showMessage(error.message, 'error');
    } finally {
        setLoading(false);
    }
 };


  const handleSearch = async (searchParams) => {
    const { title, author, publisher } = searchParams;
    let searchUrl = BOOKS_API_URL;

    // 백엔드 API가 각 검색어에 대한 엔드포인트를 지원한다고 가정
    // 여기서는 클라이언트 측 필터링으로 구현
    setLoading(true);
    try {
        const response = await fetch(searchUrl);
        if (!response.ok) throw new Error('검색에 실패했습니다.');
        let allBooks = await response.json();

        if (title) {
            allBooks = allBooks.filter(book => book.title.toLowerCase().includes(title.toLowerCase()));
        }
        if (author) {
            allBooks = allBooks.filter(book => book.author.toLowerCase().includes(author.toLowerCase()));
        }
        if (publisher) {
            allBooks = allBooks.filter(book => book.detail?.publisher?.toLowerCase().includes(publisher.toLowerCase()));
        }
        setBooks(allBooks);

    } catch (error) {
        showMessage(error.message, 'error');
    } finally {
        setLoading(false);
    }
  };


  return (
    <div className="book-manager">
      <h1>도서 관리 시스템</h1>
      {message.text && <MessageContainer message={message.text} type={message.type} />}
      {loading && <LoadingSpinner />}
      
      <BookForm onSubmit={createBook} />
      <BookSearch onSearch={handleSearch} onShowAll={loadAllBooks} />
      <BookTable books={books} onDetail={showBookDetail} onEdit={openEditModal} onDelete={deleteBook} />

      {showDetailModal && <BookDetailModal book={selectedBook} onClose={() => setShowDetailModal(false)} />}
      {showEditModal && <BookEditModal book={editingBook} onUpdate={updateBook} onClose={() => setShowEditModal(false)} />}
    </div>
  );
};

export default BookManager;