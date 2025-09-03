import { useState, useEffect } from 'react';

const BookEditModal = ({ book, onUpdate, onClose }) => {
  const [formData, setFormData] = useState({
    title: '', author: '', isbn: '', price: '', publishDate: '',
    description: '', language: '', pageCount: '', publisher: '', coverImageUrl: '', edition: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (book) {
      setFormData({
        title: book.title || '',
        author: book.author || '',
        isbn: book.isbn || '',
        price: book.price || '',
        publishDate: book.publishDate || '',
        description: book.detail?.description || '',
        language: book.detail?.language || '',
        pageCount: book.detail?.pageCount || '',
        publisher: book.detail?.publisher || '',
        coverImageUrl: book.detail?.coverImageUrl || '',
        edition: book.detail?.edition || ''
      });
      setErrors({});
    }
  }, [book]);

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

    useEffect(() => {
        const handleEscKey = (e) => {
            if (e.key === 'Escape') onClose();
        };
        document.addEventListener('keydown', handleEscKey);
        return () => document.removeEventListener('keydown', handleEscKey);
    }, [onClose]);


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
     if (errors[name]) {
      setErrors(prev => ({...prev, [name]: '' }));
    }
  };

 const validateForm = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = '제목을 입력해주세요.';
    if (!formData.author.trim()) newErrors.author = '저자를 입력해주세요.';
    if (!formData.isbn.trim()) {
      newErrors.isbn = 'ISBN을 입력해주세요.';
    } else {
      const isbnPattern = /^(?=(?:\D*\d){10}(?:(?:\D*\d){3})?$)[\d-]+$/;
      if (!isbnPattern.test(formData.isbn)) {
        newErrors.isbn = '유효한 ISBN 형식이 아닙니다 (10 또는 13자리).';
      }
    }
     if (formData.price && (isNaN(formData.price) || Number(formData.price) < 0)) {
        newErrors.price = '가격은 0 이상의 숫자여야 합니다.';
    }
    if (formData.pageCount && (isNaN(formData.pageCount) || Number(formData.pageCount) <= 0)) {
        newErrors.pageCount = '페이지 수는 0보다 커야 합니다.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      const updateData = {
        title: formData.title.trim(),
        author: formData.author.trim(),
        isbn: formData.isbn.trim(),
        price: formData.price ? parseInt(formData.price, 10) : null,
        publishDate: formData.publishDate || null,
        detailRequest: {
          description: formData.description.trim() || null,
          language: formData.language.trim() || null,
          pageCount: formData.pageCount ? parseInt(formData.pageCount, 10) : null,
          publisher: formData.publisher.trim() || null,
          coverImageUrl: formData.coverImageUrl.trim() || null,
          edition: formData.edition.trim() || null,
        },
      };
      await onUpdate(book.id, updateData);
    } catch (error) {
      console.error('Update failed:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!book) return null;

  return (
    <div className="modal" onClick={handleBackdropClick}>
      <div className="modal-content">
        <span className="close" onClick={onClose}>&times;</span>
        <h2>도서 수정</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-section">
            <h3>기본 정보</h3>
            <div className="form-grid">
              <div className="form-group">
                 <input type="text" name="title" value={formData.title} onChange={handleChange} placeholder="제목" className={errors.title ? 'error' : ''} disabled={isSubmitting} />
                 {errors.title && <span className="error-text">{errors.title}</span>}
              </div>
               <div className="form-group">
                 <input type="text" name="author" value={formData.author} onChange={handleChange} placeholder="저자" className={errors.author ? 'error' : ''} disabled={isSubmitting} />
                 {errors.author && <span className="error-text">{errors.author}</span>}
              </div>
               <div className="form-group">
                 <input type="text" name="isbn" value={formData.isbn} onChange={handleChange} placeholder="ISBN" className={errors.isbn ? 'error' : ''} disabled={isSubmitting} />
                 {errors.isbn && <span className="error-text">{errors.isbn}</span>}
              </div>
              <div className="form-group">
                <input type="number" name="price" value={formData.price} onChange={handleChange} placeholder="가격" className={errors.price ? 'error' : ''} disabled={isSubmitting} />
                 {errors.price && <span className="error-text">{errors.price}</span>}
              </div>
               <div className="form-group">
                <input type="date" name="publishDate" value={formData.publishDate} onChange={handleChange} disabled={isSubmitting} />
              </div>
            </div>
          </div>
          <div className="form-section">
            <h3>상세 정보</h3>
            <div className="form-grid">
               <div className="form-group">
                 <textarea name="description" value={formData.description} onChange={handleChange} placeholder="설명" className="full-width" disabled={isSubmitting} />
              </div>
               <div className="form-group">
                 <input type="text" name="language" value={formData.language} onChange={handleChange} placeholder="언어" disabled={isSubmitting} />
              </div>
              <div className="form-group">
                <input type="number" name="pageCount" value={formData.pageCount} onChange={handleChange} placeholder="페이지 수" className={errors.pageCount ? 'error' : ''} disabled={isSubmitting} />
                {errors.pageCount && <span className="error-text">{errors.pageCount}</span>}
              </div>
               <div className="form-group">
                 <input type="text" name="publisher" value={formData.publisher} onChange={handleChange} placeholder="출판사" disabled={isSubmitting} />
              </div>
               <div className="form-group">
                 <input type="url" name="coverImageUrl" value={formData.coverImageUrl} onChange={handleChange} placeholder="표지 이미지 URL" disabled={isSubmitting} />
              </div>
              <div className="form-group">
                 <input type="text" name="edition" value={formData.edition} onChange={handleChange} placeholder="에디션" disabled={isSubmitting} />
              </div>
            </div>
          </div>
          <div className="button-group">
            <button type="submit" disabled={isSubmitting} className={isSubmitting ? 'submitting' : ''}>{isSubmitting ? '수정 중...' : '도서 수정'}</button>
            <button type="button" onClick={onClose} disabled={isSubmitting}>취소</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookEditModal;