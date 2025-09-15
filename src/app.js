const express = require("express");
const noteRoutes = require("./routes/noteRoutes");
const app = express();
const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/v1", noteRoutes);
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
