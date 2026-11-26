import { useEffect, useState } from "react";

// components
import WorkoutDetails from "../components/WorkoutDetails";
import WorkoutForm from "../components/WorkoutForm";
import { useWorkoutsContext } from "../hooks/useWorkoutContext";
import {useAuthContext} from "../hooks/useAuthContext";
// import DeleteWorkout from "../components/DeleteWorkout";
import EditWorkoutPopup from "../components/EditWorkoutPopup";

const Home = () => {
  // const [workouts, setWorkouts] = useState(null);

  const { workouts, dispatch } = useWorkoutsContext();
  const {user} = useAuthContext();

  const API = import.meta.env.VITE_API_URL;

  useEffect(() => {
    const fetchWorkouts = async () => {
      const response = await fetch(`${API}/api/getWorkouts`, {
        headers:{
          "Authorization":`Bearer ${user.token}`
        }}); 

      // cors origin ki jugad during development proxy setup in vite.config.js ,
      // this trick only work of CRA, proxy:"localhost of backend server" in frontend package.json
      // for vite

      const json = await response.json(); // this is for parsing fetched data into json

      // check if the response is ok using "ok" property

      if (response.ok) {
        // setWorkouts(json); // json gone be array of workout documents (objects)

        dispatch({ type: "SET_WORKOUTS", payload: json }); // dispacth(action) : action object hai with property "type" and "payload"
      }
    };

    if(user){
        fetchWorkouts();
    }
  }, [dispatch,user]); // although i don't face any error in vite during date-fns; but i feel adding dependency to useEffect here is good practice;

  // home is responsible for showing all workout, select edit workout , display of popup edit

  const [selectedWorkout, setSelectedWorkout] = useState(null);

  const [isEditPopupOpen, setIsEditPopupOpen] = useState(false);

  const handleEditButton = (workout) => {
    setSelectedWorkout(workout);
    setIsEditPopupOpen(true);
  };

  const handleCancelEdit = () => {
    setSelectedWorkout(null);
    setIsEditPopupOpen(false);
  };

  // parent:<home/> child:<EditWorkoutPopup/> ko ek function provide kar raha hai as prop , so that child can communicate that edit button is clicked and also provide which on by child

  return (
    <div className="home">
      {
        <div className="workouts">
          {workouts &&
            workouts.map((workout, i) => {
              return (
                <div key={i}>
                  <WorkoutDetails
                    key={workout._id}
                    workout={workout}
                    onEdit={handleEditButton}
                  />
                  {/* <DeleteWorkout objId={workout._id}/> */}
                </div>
              );
            })}
        </div>
      }
      {
        <div className="form-container">
          <WorkoutForm />
          {/* <div className="space-right"></div> */}
        </div>
      }

      
        {isEditPopupOpen && (
          <div className="edit-overlay-layer">
          <div className="edit-popup-child">
            <EditWorkoutPopup
              workout={selectedWorkout}
              onCancel={handleCancelEdit}
            />
          </div>
           </div>
        )}
     
    </div>
  );
};

export default Home; // usually parent passed the data through props in the component  property = {value} ; here workoutProp = {workout} // state value
