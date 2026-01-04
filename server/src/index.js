import "dotenv/config";

import app from "./app.js";

const PORT = Number(process.env.PORT || 5174);

app.listen(PORT, () => {
  console.log(`API listening on http://localhost:${PORT}`);
});
