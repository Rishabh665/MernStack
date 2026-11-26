// imports
 const jwt = require("jsonwebtoken");
 const User = require("../models/userModel")
// ye middleware sabse pehle fire hoga before any handler fun run

const requireAuth = async (req, res, next) => {
  const { authorization } = req.headers;

  if (!authorization) {
    res.status(401).json({ error: "Authorization token required." });
    return;
  };


  //authorization : `Bearer ${token}`
  //  "Bearer ahfoihwo.aoer9a9uef0.jfiaiouowaioht"  split by space for second part of string  ["Bearer", "ahfoi..."]


  
 
  try{    
      const token = authorization.split(" ")[1];

  // verify that the token is not tampered with

    const jwt_payload = jwt.verify(token,process.env.SECRET);

  // destructing user id from the jwt.verify response that is payload when success or runtime error when not success
    const {_id} = jwt_payload;

  // attaching a user property to req object ; this property contain the user id ; select method to slim the document 
    req.user = await User.findOne({_id}).select("_id");

  // Safety check: what if the user no longer exists in database; this check is not redundant but needed
    // because  db.findOne({_id}).select("_id"); .select is directly chained to the query builder object
   if(!req.user){
      return res.status(401).json({error:"User not found or unauthorized."})
   }

   // Critical need of next() for moving to the next middleware or controller route 
    next();
  
   }catch(error){
        console.error(error)
        res.status(401).json({error:"Request is not authorized."})
   }

};
  

module.exports = requireAuth;