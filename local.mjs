import { handler } from "./index.mjs";

await handler({
  "vaultId": "<your vault id>",
  "itemId": "<your item id>",
  "token": "<your Service Account Token>",
  "newPassword": "NewPassword123!"
})
console.log("done")