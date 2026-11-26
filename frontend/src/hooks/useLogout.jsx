import { useAuthContext } from "./useAuthContext";
import { useWorkoutsContext } from "./useWorkoutContext";
export const useLogout = () => {
  const { dispatch } = useAuthContext();
  const {dispatch:workoutDispatch} = useWorkoutsContext();

  const logout = () => {
    // remove user: (email,token) from localStorage
    localStorage.removeItem("user");
    // globel user state ko null kardo in authContext
    // dispatch logout action
        dispatch({type:"LOGOUT"})
        workoutDispatch({type:"SET_WORKOUTS",payload:null})
  };
   return {logout}
};
