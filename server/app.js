import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import adminRoutes from "./routes/admin.routes.js";
import projectRoutes from "./routes/project.routes.js";
import contactRoutes from "./routes/contact.routes.js";
import adminBlogRoutes from "./routes/admin.blog.routes.js";
import publicBlogRoutes from "./routes/public.blog.routes.js";
import adminJobRoutes from "./routes/admin.job.routes.js";
import publicJobRoutes from "./routes/public.job.routes.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));
app.use(
  helmet({
    crossOriginResourcePolicy: false,
  })
);

app.use("/api/admin", adminRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/contact", contactRoutes);
// BLOG ROUTES
app.use("/api/admin/blogs", adminBlogRoutes);
app.use("/api/blogs", publicBlogRoutes);

// jobs route
app.use("/api/admin/jobs", adminJobRoutes);
app.use("/api/jobs", publicJobRoutes);

app.get("/", (req, res) => {
  res.send("ShreyaNix API running");
});
console.log("SMTP_USER:", process.env.SMTP_USER);
console.log("SMTP_PASS:", process.env.SMTP_PASS ? "LOADED" : "MISSING");

export default app;
