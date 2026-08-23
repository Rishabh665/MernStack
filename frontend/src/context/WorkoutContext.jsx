// context and context provider component

import { createContext, useReducer } from "react";

// custom contextprovider
export const WorkoutsContext = createContext();

export const workoutsReducer = (state, action) => {
  // state = {workouts:null} <-- obj

  switch (action.type) {
    case "SET_WORKOUTS":
      return {
        workouts: action.payload,
      };

    case "CREATE_WORKOUT":
      return {
        workouts: [action.payload, ...state.workouts], // which is gonna be a single new workout object, ... currentState.property; local state
      };

      case "DELETE_WORKOUT" :
        return{
          workouts: state.workouts.filter((w)=>w._id !== action.payload._id)
        }

        case "UPDATE_WORKOUT":
          return {
            // workouts: state.workouts.filter((w)=>w._id !== action.payload._id).push(action.payload) // this not works because the most updating is not removing , so filter is not suitable
            // also .push() returns length of array not array itself that's why workouts: [], become like workouts: 4  // error workouts.map is not a function
          
            workouts: state.workouts.map((w)=>{
              if(w._id === action.payload._id){
                return action.payload
              }else{
                return w;
              }
            })
          }

    default:
      return state;
  }
};

// custom provider component
export const WorkoutsContextProvider = ({ children }) => {
  // instead of useState we use

  const [state, dispatch] = useReducer(workoutsReducer, {
    workouts: null,
  });

  // dispatch({type:"SET_WORKOUTS", payload:[{},{}]}); // iske andar jo argument hai usko kehten hai "action" = obj
  return (
    // this thing below comes from line 6.
    <WorkoutsContext.Provider value={{...state,dispatch}}>
        {children}
    </WorkoutsContext.Provider>
  );
};
