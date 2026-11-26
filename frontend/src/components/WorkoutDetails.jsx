// creating a template for workout data

import { useWorkoutsContext } from "../hooks/useWorkoutContext";
import {useAuthContext} from "../hooks/useAuthContext";

// import date-fns function

import formatDistanceToNow from "date-fns/formatDistanceToNow";

const WorkoutDetails = ({ workout,onEdit }) => {
  const { dispatch } = useWorkoutsContext();
  const {user} = useAuthContext();
  //const [editWorkout, setEditWorkout] = useState([]); // null object wise store kartewaqt but requirement to store multiple objects so array of object
  const deleteWorkout = async () => {

    if(!user){
      return;
    }

    const API = import.meta.env.VITE_API_URL;

    try {
      const response = await fetch(`${API}/api/deleteWorkout/${workout._id}`, {
        method: "DELETE",
        headers:{
          "Authorization":`Bearer ${user.token}`
        }
      });
      const json = await response.json();

      if (response.ok) {
        dispatch({ type: "DELETE_WORKOUT", payload: json });
      }
    } catch (error) {
      console.log(error.message);
    }
  };


  return (
    <div className="workout-details">
      <h4>{workout.title}</h4>
      <p>
        <strong>Load (kg):</strong>
        {" " + workout.load}
      </p>
      <p>
        <strong>Reps:</strong>
        {" " + workout.reps}
      </p>
      <p>
        {formatDistanceToNow(new Date(workout.createdAt), { addSuffix: true })}
      </p>
      <span className="material-symbols-outlined" onClick={deleteWorkout}>
        delete
      </span>
      <button onClick={()=>onEdit(workout)}>edit</button>
    </div>
  );
};
export default WorkoutDetails;
