import express from "express";
import cors from "cors";

import { createExpressMiddleware } from "@trpc/server/adapters/express";
// import { createUserSchema } from "@repo/utils";

import { appRouter } from "@repo/trpc";
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use("/trpc", createExpressMiddleware({ router: appRouter }));
// app.post("/users", (req, res) => {
//   const result = createUserSchema.safeParse(req.body);
//   if (!result.success) {
//     const message = result.error.issues
//       .map((issue) => issue.message)
//       .join(", ");
//     return res.status(400).json({ success: false, message });
//   }
//   console.log(result.data);
//   res.status(201).json({
//     success: true,
//     message: "User created successfully",
//     data: result.data,
//   });
// });
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
