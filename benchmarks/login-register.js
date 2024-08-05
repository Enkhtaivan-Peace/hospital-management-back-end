"use strict";
const autocannon = require("autocannon");
require("dotenv").config();

function startBench() {
  const url = `http://localhost:${process.env.PORT}` || 8001;

  const args = process.argv.slice(2);
  const numberConnection = args[0] || 100000;
  const maxConnectionRequests = args[1] || 1;

  const instance = autocannon(
    {
      url,
      connections: numberConnection,
      duration: 60 * 10,
      maxConnectionRequests,
      headers: {
        "content-type": "application/json",
      },
      requests: [
        {
          method: "POST",
          path: "/api/v1/admins/login",
          setupRequest: function (request) {
            return request;
          },
        },
      ],
    },
    finishedBench
  );

  autocannon.track(instance);

  function finishedBench(err, res) {
    console.log("finished benchmark", err, res);
  }
}

startBench();
