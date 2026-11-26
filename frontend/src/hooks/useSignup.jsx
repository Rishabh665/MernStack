import { useState } from "react";
import { useAuthContext } from "./useAuthContext";

export const useSignup = () => {
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const { dispatch } = useAuthContext(); // main functional component ke andar hi kaam karga , sub function ke andar nahi

  // function for hitting api endpoint for signing up the user

  const signUp = async (email, password) => {
    // har bar jab nayi request bhejege to loading state true and previous error state null honi chahiye
    setIsLoading(true);
    setError(null);

    const response = await fetch(
      `${import.meta.env.VITE_API_URL}/api/user/signup`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      },
    );

    // deserialization
    const jsonData = await response.json();

    // check response

    if (!response.ok) {
      setIsLoading(false);
      setError(jsonData.error);
    }

    if (response.ok) {
      //localStorage save
      localStorage.setItem("user", JSON.stringify(jsonData));

      // AuthContext update
      dispatch({ type: "LOGIN", payload: jsonData }); // action {type:"",payload:""}

      // loading band karni hai
      setIsLoading(false);
    }
  };

  return {signUp,isLoading,error} ;
};
