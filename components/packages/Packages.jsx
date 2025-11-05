import { FaHeart } from "react-icons/fa"; 
import "./Packages.css";

export default function Packages({ heading, data }) {
  return (
    <div className="Packages">
      <h2 className="heading">{heading.title}</h2>

      <div className="container">
        {data.map((elem) => (
          <div
            key={elem.id}
            className="item"
            style={{
              backgroundImage: `url(${elem.image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }}
          >
            <span className="discount">{elem.discount}</span>

            <div className="content">
              <p className="price-heart">
                <FaHeart className="heart-icon" />
              </p>
              <p>{elem.title}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
