import { prisma } from "../prisma/client";
import bcrypt from "bcrypt";
import { generateToken } from "../utils/jwt"

export async function registerUser(body: any) {
  const { name, email, password } = body;

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await prisma.user.create({
    data: {
      name: name ?? null,  
      email,
      password: hashedPassword,
    },
  });

  return user;
}

export async function loginUser(body: any) {
  const { email, password } = body;

  // cek user by email
  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    throw new Error("User not found");
  }

  // cek password
  const isValid = await bcrypt.compare(password, user.password);
  if (!isValid) {
    throw new Error("Invalid password");
  }

  // buat token
  const token = generateToken({
    id: user.id,
    email: user.email,
    role: user.role,
  });

  // hapus password sebelum d kirim ke user
  const { password: _, ...safeUser } = user;

  return {
    user: safeUser,
    token,
  };
}

