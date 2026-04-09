import connectDB from "@/lib/db";
import Note from "@/models/note";
import { NextResponse } from "next/server";
import mongoose from "mongoose";

export async function GET(request) {
    try {
        await connectDB();
        const notes = await Note.find().sort({ createdAt: -1 });
        return NextResponse.json({
            success: true,
            data: notes
        }, { status: 200 })
    }
    catch (error) {
        return NextResponse.json({
            success: false,
            error: error.message
        }, { status: 400 })
    }

}


export async function POST(request) {
    try {
        await connectDB();
        const body = await request.json();
        const note = await Note.create(body);
        return NextResponse.json({ success: true, data: note }, { status: 200 })
    }
    catch (error) {
        console.log("❌", error.name, error.message)
        return NextResponse.json({ success: false, error: error.message }, { status: 400 })
    }
}