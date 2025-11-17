/**
 * Firebase Firestore service
 * For storing leads in Firebase
 */

let admin = null;
let db = null;

function initializeFirebase() {
    if (admin) return; // Already initialized
    
    try {
        admin = require('firebase-admin');
        
        const serviceAccount = {
            type: "service_account",
            project_id: process.env.FIREBASE_PROJECT_ID,
            private_key: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
            client_email: process.env.FIREBASE_CLIENT_EMAIL,
        };
        
        admin.initializeApp({
            credential: admin.credential.cert(serviceAccount)
        });
        
        db = admin.firestore();
        console.log('Firebase initialized successfully');
    } catch (error) {
        console.error('Firebase initialization error:', error);
        throw new Error('Failed to initialize Firebase');
    }
}

async function saveLead(leadData) {
    if (!db) {
        initializeFirebase();
    }
    
    try {
        const projectName = leadData.projectName || 'unknown';
        const leadId = db.collection('projects').doc(projectName)
            .collection('leads').doc().id;
        
        const leadDoc = {
            ...leadData,
            id: leadId,
            createdAt: admin.firestore.FieldValue.serverTimestamp(),
            updatedAt: admin.firestore.FieldValue.serverTimestamp()
        };
        
        await db.collection('projects').doc(projectName)
            .collection('leads').doc(leadId).set(leadDoc);
        
        return { success: true, id: leadId };
    } catch (error) {
        console.error('Firebase save error:', error);
        throw error;
    }
}

async function getLeads(projectName, limit = 100) {
    if (!db) {
        initializeFirebase();
    }
    
    try {
        const snapshot = await db.collection('projects').doc(projectName)
            .collection('leads')
            .orderBy('createdAt', 'desc')
            .limit(limit)
            .get();
        
        return snapshot.docs.map(doc => doc.data());
    } catch (error) {
        console.error('Firebase get error:', error);
        throw error;
    }
}

module.exports = {
    initializeFirebase,
    saveLead,
    getLeads
};

