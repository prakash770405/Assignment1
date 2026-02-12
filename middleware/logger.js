// const requestLogger = (req, res, next) => {
//   const start = Date.now();
//   console.log(`${req.method} ${req.url}`);

//   res.on("finish", () => {
//     const duration = Date.now() - start;
//     console.log(`${req.method} ${req.url} -> ${res.statusCode} (${duration}ms)`);
//   });

// };

// module.exports = requestLogger;

const requestLogger = (req, res, next) => {
  const start = Date.now();
  console.log(`${req.method} ${req.url}`);

  res.on("finish", () => {
    const duration = Date.now() - start;
    console.log(
      `${req.method} ${req.url} -> ${res.statusCode} (${duration}ms)`
    );
  });

  next(); //next is not called
};

module.exports = requestLogger;
