import "./ExerciseCard.css";

type Props = {
  imagen: string;
  nombre: string;
};

export default function ExerciseCard({ imagen, nombre }: Props) {
  return (
    <div className="card">
      <img src={imagen} alt={nombre} className="card-image" />

      <div className="card-info">
        <h3>{nombre}</h3>
        <p>3 séries x 12 repetições</p>
      </div>

      <span className="arrow">{">"}</span>
    </div>
  );
}