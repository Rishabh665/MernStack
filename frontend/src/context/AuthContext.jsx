import { useEffect, useReducer } from "react";
import { createContext } from "react";

export const AuthContext = createContext(); // invoke

export const authReducer = (state, action) => {
  // useReducer ke liye authReducer function
  switch (action.type) {
    case "LOGIN":
      return { user: action.payload }; // action.payload  res.body se aaya hai

    case "LOGOUT":
      return { user: null };

    default:
      return state;
  }
};

export const AuthContextProvider = ({ children }) => {
  // context provider function

  const [state, dispatch] = useReducer(authReducer, {
    user: null,
  });

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user")); // JSON.parse --> string ko JS object transform karta hai

    if (user) {
      dispatch({ type: "LOGIN", payload: user });
    }
  }, []); // empty dependency array means it will run at the time when app starts or reload: first mounting

  console.log("AuthContext state: ", state);

  return (
    <AuthContext.Provider value={{ ...state, dispatch }}>
      {children}
    </AuthContext.Provider>
  );
};
