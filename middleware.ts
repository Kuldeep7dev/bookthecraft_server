import { NextRequest } from "next/server"

export function middleware(req: NextRequest) {
    const token = req.cookies.get()
}