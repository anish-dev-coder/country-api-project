import React, { useContext, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ThemeContext } from "../contexts/context";
import { useTheme } from "../hooks/useTheme";

const DetailPage = () => {
  const param = useParams();
  const [countryDetail, setCountryDetail] = useState({});
  const countryname = param.country;

  const [isDark] = useTheme();

  useEffect(() => {
    fetch(`https://restcountries.com/v3.1/name/${countryname}`)
      .then((data) => data.json())
      .then(([data]) => {
        setCountryDetail({
          name: data.name.common,
          nativeName: Object.values(data.name.nativeName)[0].common,
          flag: data.flags.svg,
          population: data.population,
          resion: data.region,
          subregion: data.subregion,
          capital: data.capital.join(", "),
          domain: data.tld.join(", "),
          currencie: Object.values(data.currencies)
            .map((cname) => cname.name)
            .join(", "),
          symbol: Object.values(data.currencies)
            .map((cname) => cname.symbol)
            .join(", "),
          lang: Object.values(data.languages).join(", "),
        });
      });
  }, [countryname]);

  return (
    <>
      <main className={`${isDark ? "dark" : ""}`}>
        <section className="detail">
          <Link to={"/"} className="back-btn">
            <i className="fas fa-arrow-left"></i>
            <span>Back</span>
          </Link>

          <div className="flex">
            <div className="image">
              <img src={countryDetail.flag} alt="" />
            </div>
            <div className="content">
              <h2>{countryDetail.name}</h2>
              <div className="box">
                <div className="col">
                  <p>
                    native name :{" "}
                    <span id="nativename">{countryDetail.nativeName}</span>
                  </p>
                  <p>
                    population :{" "}
                    <span id="population">
                      {countryDetail.population?.toLocaleString("en-IN")}
                    </span>
                  </p>
                  <p>
                    region :<span id="region">{countryDetail.resion}</span>
                  </p>
                  <p>
                    sub region :
                    <span id="subregion">{countryDetail.subregion}</span>
                  </p>
                  <p>
                    capital :<span id="capital">{countryDetail.capital}</span>
                  </p>
                </div>
                <div className="col">
                  <p>
                    domain : <span id="domain">{countryDetail.domain}</span>
                  </p>
                  <p>
                    currencies :
                    <span id="currency">{countryDetail.currencie}</span>
                  </p>
                  <p>
                    currency symbole :
                    <span id="symbol">{countryDetail.symbol}</span>
                  </p>
                  <p>
                    languages : <span id="languages">{countryDetail.lang}</span>
                  </p>
                </div>
              </div>
              <div className="border">
                <label>borders :</label>
                {countryDetail.borders?.map((border) => (
                  <Link to={`/${border}`} key={border}>
                    {border}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default DetailPage;
