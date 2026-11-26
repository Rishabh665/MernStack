// import
const User = require("../models/userModel"); // user-model wrapped in User variable
const jwt = require("jsonwebtoken");

// jwt token generator function
const createToken = (_id) => {
  const PAYLOAD = { _id: _id };
  const SECRET = process.env.SECRET;
  const PROPERTY = { expiresIn: "3d" };

  return jwt.sign(PAYLOAD, SECRET, PROPERTY);
};

// login user
const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.login(email, password);
    // create a token
    const token = createToken(user._id);
    // sending the email and token in the response
    res.status(200).json({ email, token });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// signup user
const signupUser = async (req, res) => {
  // first grab the email and password
  // from request body -> req.body // req object
  const { email, password } = req.body;

  try {
    const user = await User.signup(email, password);
    // create a token
    const token = createToken(user._id);
    // sending the email and token in the response
    res.status(200).json({ email, token });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
  // res.json({message:"signup user successful"})
};

// export these functions as properties inside an object

module.exports = { loginUser, signupUser };
