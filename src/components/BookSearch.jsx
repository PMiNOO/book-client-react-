import { useState } from 'react';

const BookSearch = ({ onSearch, onShowAll }) => {
  const [searchParams, setSearchParams] = useState({
    title: '',
    author: '',
    publisher: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSearchParams(prev => ({ ...prev, [name]: value }));
  };

  const handleSearch = () => {
    onSearch(searchParams);
  };

  const handleEnter = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handleShowAll = () => {
    setSearchParams({ title: '', author: '', publisher: '' });
    onShowAll();
  };

  return (
    <div className="container">
      <h2>도서 검색</h2>
      <div className="search-bar">
        <input type="text" name="title" value={searchParams.title} onChange={handleChange} onKeyDown={handleEnter} placeholder="제목으로 검색" />
        <input type="text" name="author" value={searchParams.author} onChange={handleChange} onKeyDown={handleEnter} placeholder="저자로 검색" />
        <input type="text" name="publisher" value={searchParams.publisher} onChange={handleChange} onKeyDown={handleEnter} placeholder="출판사로 검색" />
        <button onClick={handleSearch}>검색</button>
        <button onClick={handleShowAll}>전체 보기</button>
      </div>
    </div>
  );
};

export default BookSearch;