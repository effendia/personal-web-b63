import  jwt  from "jsonwebtoken"

//ambil jwt secret
const JWT_SECRET = process.env.JWT_SECRET as string

export interface UserPayload {
    id: number
    role: string
}
//hak ases tokennya
export function signToken(payload:UserPayload) {
    return jwt.sign(payload, JWT_SECRET, { expiresIn: "1d"}) //expired
    //parameter yg harus digunakan
}

//cek token betul atau tidak
export function verifyToken( token: string) {
    return jwt.verify(token, JWT_SECRET) as UserPayload
}