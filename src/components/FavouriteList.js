import { useContext } from "react";
import { StudentContext } from "../context/StudentContext";

function FavouriteList() {

  const { favourites, removeFavourite } = useContext(StudentContext);

  return (
    <div className="container">

      <h2>Favourite Students</h2>

      {favourites.length === 0 ? (
        <h3>No favourite students added yet</h3>
      ) : (
        favourites.map((student) => (
          <div className="card" key={student.id}>
            <h3>{student.name}</h3>

            <p>Roll No : {student.id}</p>

            <button
              className="remove"
              onClick={() => removeFavourite(student.id)}
            >
              Remove
            </button>
          </div>
        ))
      )}

    </div>
  );
}

export default FavouriteList;