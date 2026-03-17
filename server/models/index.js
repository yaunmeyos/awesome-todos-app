const { getConnectedClient } = require("../database");

const getCollection = () => {
  const client = getConnectedClient();
  // Changed "todosdb" to "awesometodos" to match your screenshots
  const collection = client.db("awesometodos").collection("todos");
  return collection;
};

module.exports = { getCollection };