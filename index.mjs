import { createClient } from "@1password/sdk"

async function update1Password({ vaultId, itemId, token, newPassword }) {
  console.log("creating 1Password client")

  const client = await createClient({
    auth: token,
    integrationName: "MyIntegration",
    integrationVersion: "v1.0.0",
  })

  console.log("get current item")
  const currentItem = await client.items.get(vaultId, itemId)

  const newItem = {
    ...currentItem,
    fields: currentItem.fields.map((f) => {
      if (f.title === "password") {
        return { ...f, value: newPassword }
      } else {
        return f
      }
    }),
  }

  console.log("put new item")
  await client.items.put(newItem)
  console.log("1Password item updated successfully")
}

export async function handler(event) {
  await update1Password(event)
  return "new password set in 1Password"
}