import React, { useContext, useEffect, useState } from "react";
import SearchBar from "./SearchBar";
import SelectBar from "./SelectBar";
import Card from "./Card";
import { useTheme } from "../hooks/useTheme";
// import countryData from "../data";
const Home = () => {
  const [query, setQuery] = useState("");
  const [countryData, setCountryData] = useState([]);
  const [isDark] = useTheme();

  useEffect(() => {
    fetch(`https://restcountries.com/v3.1/independent?=true`)
      .then((data) => data.json())
      .then((data) => {
        setCountryData(data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <div>
      <main className={`${isDark ? "dark" : ""}`}>
        <section className="option">
          <SearchBar setQuery={setQuery} />
          <SelectBar setQuery={setQuery} />
        </section>
        <section className="box-container">
          {countryData
            .filter(
              (country) =>
                country.name.common.toLowerCase().includes(query) ||
                country.region.toLowerCase().includes(query)
            )
            .map((country, i) => (
              <Card datas={country} key={i} />
            ))}
        </section>
      </main>
    </div>
  );
};

export default Home;
