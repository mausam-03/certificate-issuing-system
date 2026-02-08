import "dotenv/config";
import app from "./app.js";

app.listen(3000, () => {
  console.log("Certificate service running on 3000");
});
