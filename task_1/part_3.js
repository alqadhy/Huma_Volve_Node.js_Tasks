const http = require("http");

// Students DB
const ALL_STUDENTS = [
  { id: 1, name: "Ali" },
  { id: 2, name: "Mohammed" },
  { id: 3, name: "Mosa" },
  { id: 4, name: "Gamal" },
];

// Get the req body
const getRequestBody = (req) => {
  return new Promise((resolve, reject) => {
    let body = "";

    req.on("data", (chunk) => {
      body += chunk.toString();
    });

    req.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (error) {
        reject(new Error("Invalid JSON data"));
      }
    });

    // Handle any network errors
    req.on("error", (err) => {
      reject(err);
    });
  });
};

const server = http.createServer(async (req, res) => {
  res.setHeader("Content-Type", "application/json");

  if (req.url == "/students") {
    switch (req.method) {
      case "GET":
        res.statusCode = 200;
        res.end(JSON.stringify({ data: ALL_STUDENTS }));
        break;

      case "POST": {
        const body = await getRequestBody(req);

        const newStudent = {
          id: ALL_STUDENTS.length
            ? ALL_STUDENTS[ALL_STUDENTS.length - 1].id + 1
            : 1,
          name: body.name, // Fixed: changed from req to body.name
        };

        ALL_STUDENTS.push(newStudent);
        res.statusCode = 201;
        res.end(JSON.stringify({ message: "Student added", data: newStudent }));
        break;
      }

      case "PUT": {
        // Added brackets for scope
        const body = await getRequestBody(req);

        // Quick fix: Find the student index based on an ID passed in the body since URL parsing isn't set up yet
        const studentIndex = ALL_STUDENTS.findIndex((s) => s.id === body.id);

        if (studentIndex !== -1) {
          ALL_STUDENTS[studentIndex].name = body.name;
          res.statusCode = 200;
          res.end(
            JSON.stringify({
              message: "Student updated",
              data: ALL_STUDENTS[studentIndex],
            }),
          );
        } else {
          res.statusCode = 404;
          res.end(JSON.stringify({ message: "Student not found" }));
        }
        break;
      }

      case "DELETE":
        const deletedStudent = ALL_STUDENTS.splice(0, 1);
        res.writeHead(200);
        res.end(
          JSON.stringify({
            message: "Student deleted",
            data: deletedStudent[0],
          }),
        );
        break;
    }
  } else {
    res.statusCode = 404;
    res.end(JSON.stringify({ message: "This route doesn't exist." }));
  }
});

// Run the server
server.listen(3000, () => {
  console.log("Server is running on port 3000...");
});
