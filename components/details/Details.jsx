import { FaStar } from "react-icons/fa";
import "./Details.css";

export default function Details({ data }) {
  return (
    <div className="Details">
      <p>{data.description}</p>

      <div className="stars">
        {Array.from({ length: 5 }, (_, i) => (
            <FaStar key={i} className="star" />
        ))}
      </div>
    </div>
  );
}
