// Passwords for testing:
// admin@example.com / admin123
// morty@example.com / morty123
// Passwords are stored as bcrypt hashes, not as plain text.

const users = [
  {
    id: 1,
    email: "admin@example.com",
    name: "Admin User",
    passwordHash:
      "$2b$10$tY7GoPLqNz3Klu10tRDgCuGUEFXs7zQvVhbeTbyDzX4B3K.tH7PDG",
  },
  {
    id: 2,
    email: "morty@example.com",
    name: "Morty User",
    passwordHash:
      "$2b$10$.KHelVAKKiPlYrSGTMhW.umEpIebJ/styCMqisgG14xwPemO3eIYa",
  },
];

module.exports = users;
