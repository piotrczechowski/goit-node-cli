import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import { v4 as uuidv4 } from "uuid";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const contactsPath = path.join(__dirname, "contacts.json");

async function readContactsFile() {
  try {
    const data = await fs.readFile(contactsPath, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    if (error.code === "ENOENT") {
      await fs.writeFile(contactsPath, "[]");
      return [];
    }
    throw error;
  }
}

export async function listContacts() {
  return await readContactsFile();
}

export async function getContactById(contactId) {
  const contacts = await readContactsFile();
  return contacts.find((c) => c.id === contactId) || null;
}

export async function removeContact(contactId) {
  const contacts = await readContactsFile();
  const index = contacts.findIndex((c) => c.id === contactId);
  if (index === -1) return null;
  const [removed] = contacts.splice(index, 1);
  await fs.writeFile(contactsPath, JSON.stringify(contacts, null, 2));
  return removed;
}

export async function addContact(name, email, phone) {
  const contacts = await readContactsFile();
  const newContact = { id: uuidv4(), name, email, phone };
  contacts.push(newContact);
  await fs.writeFile(contactsPath, JSON.stringify(contacts, null, 2));
  return newContact;
}
