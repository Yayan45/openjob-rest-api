const express = require("express");

const usersRoutes = require("../services/users/routes");
const authenticationRoutes = require("../services/authentications/routes");
const errorMiddleware = require("../middlewares/error");
const routes = require("../routes");
const companyRoutes = require("../services/companies/routes");
const categoryRoutes = require("../services/categories/routes");
const jobRoutes = require("../services/jobs/routes");
const profileRoutes = require("../services/profile/routes");
const applicationRoutes = require("../services/applications/routes");
const bookmarkRoutes = require("../services/bookmarks/routes");
const documentRoutes = require("../services/documents/routes");

const app = express();

app.use(express.json());

app.use("/users", usersRoutes);

app.use("/authentications", authenticationRoutes);
app.use(routes);
app.use("/companies", companyRoutes);
app.use("/categories", categoryRoutes);
app.use("/jobs", jobRoutes);
app.use("/profile", profileRoutes);
app.use("/applications", applicationRoutes);
app.use(bookmarkRoutes);
app.use(documentRoutes);

app.use(errorMiddleware);

module.exports = app;
