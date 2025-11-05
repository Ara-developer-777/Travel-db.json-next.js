import { FaHeart } from "react-icons/fa"; 
import "./Gallery.css";

export default function Packages({ heading, data }) {
  return (
    <div className="Gallery">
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

            <div className="content">
              <h3 className="title">{elem.title}</h3>
              <p className="description">{elem.description}</p>
              <p className="price-heart">
                <FaHeart className="heart-icon" />
              </p>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}