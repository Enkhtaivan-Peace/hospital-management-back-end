"use strict";
const autocannon = require("autocannon");
require("dotenv").config();

function startBench() {
  const url = `http://localhost:${process.env.PORT}` || 8001;

  const args = process.argv.slice(2);
  const numberConnection = args[0] || 10000;
  const maxConnectionRequests = args[1] || 10;

  const instance = autocannon(
    {
      url,
      connections: numberConnection,
      duration: 120,
      maxConnectionRequests,
      headers: {
        "content-type": "application/json",
      },
      requests: [
        {
          method: "GET",
          path: "/api/v1/todos",
        },
      ],
    },
    finishedBench
  );

  autocannon.track(instance);

  function finishedBench(err, res) {
    console.log("benchmark test дууслаа:", err, res);
  }
}

startBench();
