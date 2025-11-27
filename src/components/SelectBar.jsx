import React from "react";

const SelectBar = ({ setQuery }) => {
  return (
    <>
      <select onChange={(e) => setQuery(e.target.value.toLowerCase())}>
        <option hidden>filter by region</option>
        <option value="Africa">Africa</option>
        <option value="Europe">Europe</option>
        <option value="Oceania">Oceania</option>
        <option value="Americas">Americas</option>
        <option value="Asia">Asia</option>
      </select>
    </>
  );
};

export default SelectBar;
