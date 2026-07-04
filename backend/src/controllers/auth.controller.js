const bcrypt = require("bcryptjs");
const users = require("../data/users");
const {
  createAccessToken,
  createRefreshToken,
  verifyRefreshToken,
} = require("../utils/jwt");

function toPublicUser(user) {
  return {
    id: user.id,
    email: user.email,
    name: user.name,
  };
}

async function login(req, res) {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  const user = users.find((item) => item.email === email);

  if (!user) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  const isPasswordValid = await bcrypt.compare(password, user.passwordHash);

  if (!isPasswordValid) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  return res.json({
    accessToken: createAccessToken(user),
    refreshToken: createRefreshToken(user),
    user: toPublicUser(user),
  });
}

function refresh(req, res) {
  const { refreshToken } = req.body;

  if (!refreshToken) {
    return res.status(400).json({ message: "Refresh token is required" });
  }

  try {
    const payload = verifyRefreshToken(refreshToken);

    if (payload.type !== "refresh") {
      return res.status(401).json({ message: "Invalid refresh token" });
    }

    const user = users.find((item) => item.id === payload.sub);

    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    return res.json({
      accessToken: createAccessToken(user),
    });
  } catch (error) {
    return res.status(401).json({ message: "Refresh token is invalid or expired" });
  }
}

function me(req, res) {
  const user = users.find((item) => item.id === req.user.sub);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  return res.json({ user: toPublicUser(user) });
}

module.exports = {
  login,
  refresh,
  me,
};
