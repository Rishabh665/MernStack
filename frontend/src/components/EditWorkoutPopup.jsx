import { useState } from "react";
import { useWorkoutsContext } from "../hooks/useWorkoutContext";
import {useAuthContext} from "../hooks/useAuthContext"
const EditWorkoutPopup = ({ workout, onCancel }) => {
  // states which workout values on popup (initial values from workout object and their properties specific to which you originally give/saved in backend)

  const { dispatch } = useWorkoutsContext(); // hook cannot be called inside another function, main function ke andar hi karna hota hai 

  const [title, setTitle] = useState(workout.title);
  const [load, setLoad] = useState(workout.load);
  const [reps, setReps] = useState(workout.reps);

  const updatedData = { title, load, reps };

  const API = import.meta.env.VITE_API_URL;

  const {user} = useAuthContext(); // auth hook

  const saveEditWorkout = async () => {
    // The edited data (payload) is passed to the handleSaveEdit function when  save button is clicked and function is called
    // this function recieves it as argument: updatedData

    // we are doing put request and context update here to keep our code clean and since all necessary data is available to this component we
    // can perform the put request separately here where without bloating our home(parent) component

    try {
      const response = await fetch(`${API}/api/updateWorkout/${workout._id}`, {  // 404 is liye aya response because route shai nai tha : forget to write /api/
        method: "PATCH", //specify PATCH
        headers: {
          "Authorization": `Bearer ${user.token}`,
          "Content-Type": "application/json", //tell server it's json
        },
        body: JSON.stringify(updatedData),
      });


      const result = await response.json(); // parse JSON response

      console.log("updated workout:", result);

      if(response.ok){
        dispatch({type:"UPDATE_WORKOUT",payload:result})

        onCancel();
      }



    } catch (error) {
      console.error("Error updating workout:", error);
    }
  };

  return (
    <div >
      <h1>Edit Form</h1>
      <div className="edit-fields">
        <label>Workout Title:</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <label>Load (in kg):</label>

        <input
          type="number"
          value={load}
          onChange={(e) => setLoad(e.target.value)}
        />

        <label>Number of Reps</label>

        <input
          type="number"
          value={reps}
          onChange={(e) => setReps(e.target.value)}
        />
      </div>
      <div className="edit-popup-btn">
        <button onClick={saveEditWorkout}>save</button>
        <button onClick={onCancel}>cancel</button>
      </div>
    </div>
  );
};
export default EditWorkoutPopup;

// const handleSaveEdit =()=>{

//     // console.log(`payload:${payload}`)  inside template literal js convert object to string
//     console.log(payload,typeof(payload));
//     // or if want string specifically then below code:
//     console.log(JSON.stringify(payload),typeof(JSON.stringify(payload)));
// }
