import { NextResponse } from 'next/server';
import { MongoClient } from 'mongodb';

const uri = process.env.MONGO_DB_URI;
const dbName = process.env.AUTH_DB_NAME || 'hireloop_db';

let client;
let clientPromise;

if (!uri) {
    throw new Error('Please add your MONGO_DB_URI to .env.local');
}

async function getClient() {
    if (!client) {
        client = new MongoClient(uri);
        clientPromise = client.connect();
    }
    return clientPromise;
}

export async function POST(request) {
    try {
        const data = await request.json();

        const client = await getClient();
        const db = client.db(dbName);
        const collection = db.collection('jobs');

        const result = await collection.insertOne({
            ...data,
            createdAt: new Date(),
            updatedAt: new Date(),
        });

        console.log("✅ Job Saved in MongoDB:", result.insertedId);

        return NextResponse.json({ 
            success: true, 
            insertedId: result.insertedId,
            message: "Job posted successfully!"
        });

    } catch (error) {
        console.error("❌ MongoDB Error:", error);
        return NextResponse.json({ 
            success: false, 
            error: error.message 
        }, { status: 500 });
    }
}