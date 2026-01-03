import fs from "fs";
import path from "path";

const DB_PATH = path.join(process.cwd(), "data", "assessments.json");
const USERS_DB_PATH = path.join(process.cwd(), "data", "users.json");

// Ensure data directory exists
if (!fs.existsSync(path.join(process.cwd(), "data"))) {
  fs.mkdirSync(path.join(process.cwd(), "data"));
}

// Ensure files exist
if (!fs.existsSync(DB_PATH)) {
  fs.writeFileSync(DB_PATH, JSON.stringify([]));
}
if (!fs.existsSync(USERS_DB_PATH)) {
  fs.writeFileSync(USERS_DB_PATH, JSON.stringify([]));
}

export type AssessmentRecord = {
  id: string;
  childName: string;
  parentName: string;
  ageMonths: number;
  heightCm: number;
  weightKg: number;
  address: string;
  districtId: string;
  status: "NORMAL" | "STUNTED";
  logisticsStatus?: string;
  trackingId?: string;
  createdAt: string;
};

export type User = {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
};

// --- Assessment Functions ---

export async function getAssessments(): Promise<AssessmentRecord[]> {
  const data = fs.readFileSync(DB_PATH, "utf-8");
  return JSON.parse(data);
}

export async function saveAssessment(record: AssessmentRecord) {
  const assessments = await getAssessments();
  assessments.push(record);
  fs.writeFileSync(DB_PATH, JSON.stringify(assessments, null, 2));
}

export async function updateAssessmentStatus(requestId: string, status: string) {
  const assessments = await getAssessments();
  const index = assessments.findIndex(a => a.id === requestId);
  if (index !== -1) {
    assessments[index].logisticsStatus = status;
    fs.writeFileSync(DB_PATH, JSON.stringify(assessments, null, 2));
    return true;
  }
  return false;
}

// --- User Functions ---

export async function getUsers(): Promise<User[]> {
  const data = fs.readFileSync(USERS_DB_PATH, "utf-8");
  return JSON.parse(data);
}

export async function getUserByEmail(email: string): Promise<User | undefined> {
  const users = await getUsers();
  return users.find(u => u.email === email);
}

export async function createUser(user: User) {
  const users = await getUsers();
  users.push(user);
  fs.writeFileSync(USERS_DB_PATH, JSON.stringify(users, null, 2));
}
