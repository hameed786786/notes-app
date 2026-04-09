import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Note from '@/models/note';

export async function DELETE(request,{params}) {
    try {
        await connectDB();
        const { id } = await params;
        const note = await Note.findByIdAndDelete(id);
        if (!note) {
            return NextResponse.json({ success: false, error: "Note not found" }, { status: 404 })
        }
        return NextResponse.json({ success: true, data: note }, { status: 200 })
    }
    catch (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 400 })
    }
}

export async function PUT(request,{params}) {
    try{
        await connectDB();
        const body = await request.json();
        const { id } = await params;
        const note = await Note.findByIdAndUpdate(id, { ...body , updatedAt: Date.now() }, { new: true });   
        if(!note){
            return NextResponse.json({ success: false, error: "Note not found" }, { status: 404 })
        } 
        return NextResponse.json({ success: true, data: note }, { status: 200 })   
    }
    catch(error){
        return NextResponse.json({ success: false, error: error.message }, { status: 400 })
    }
}