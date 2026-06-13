import "./ExerciseList.css";
import ExerciseCard from "./ExerciseCard";

export default function ExerciseList() {
  return (
    <div className="container">
      <ExerciseCard
        imagen="/puxada-frontal.png"
        nombre="Puxada frontal"
      />
        <ExerciseCard
        imagen="/remada-curvada.png"
        nombre="Remada curvada"
      />
    </div>
  );
}