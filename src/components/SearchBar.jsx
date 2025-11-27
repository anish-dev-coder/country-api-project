import React from "react";

const SearchBar = ({ setQuery }) => {
  return (
    <>
      <div className="form">
        <i className="fas fa-search"></i>
        <input
          type="text"
          placeholder="search country"
          onChange={(e) => setQuery(e.target.value.toLowerCase())}
        />
      </div>
    </>
  );
};

export default SearchBar;
