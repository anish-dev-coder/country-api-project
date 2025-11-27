import React from "react";
import { Link } from "react-router-dom";

const Card = ({ datas }) => {
  const { name, flags, population, region, capital } = datas;
  return (
    <>
      <Link to={`/${name.common}`} className="box">
        <div className="img">
          <img src={flags.svg} alt={name.common} />
        </div>
        <div className="content">
          <h3>
            country : <span>{name.common}</span>
          </h3>
          <p>
            population : <span>{population.toLocaleString("en-IN")}</span>
          </p>
          <p>
            region : <span>{region}</span>
          </p>
          <p>
            capital : <span>{capital?.[0]}</span>
          </p>
        </div>
      </Link>
    </>
  );
};

export default Card;
