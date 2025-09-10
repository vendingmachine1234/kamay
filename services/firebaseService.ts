
// Since firebase is loaded from CDN, we need to declare the global variable.
declare const firebase: any;

const firebaseConfig = {
    apiKey: "AIzaSyBo41yfxA-XuM4nF4ISYW2_B5qTSW45AtY",
    authDomain: "vending-31018.firebaseapp.com",
    databaseURL: "https://vending-31018-default-rtdb.us-central1.firebasedatabase.app",
    projectId: "vending-31018",
    storageBucket: "vending-31018.appspot.com",
    messagingSenderId: "538188463039",
    appId: "1:538188463039:web:bcd57f6cbe2319301f3f0a"
};

let database: any;

export const initializeFirebase = () => {
    // Check if firebase is available on the window object
    if (typeof firebase === 'undefined') {
        console.error("Firebase SDK not loaded. Make sure the script tags are in your index.html");
        return;
    }

    if (!firebase.apps.length) {
        firebase.initializeApp(firebaseConfig);
    }
    database = firebase.database();
};

export const saveLogoToDB = async (logoUrl: string): Promise<void> => {
    if (!database) {
        console.error("Firebase not initialized");
        return;
    }
    try {
        await database.ref('logo/url').set(logoUrl);
    } catch (error) {
        console.error("Error saving logo to Firebase:", error);
    }
};

export const getLogoFromDB = async (): Promise<string | null> => {
    if (!database) {
        console.error("Firebase not initialized");
        return null;
    }
    const snapshot = await database.ref('logo/url').get();
    if (snapshot.exists()) {
        return snapshot.val();
    }
    return null;
};

export const saveDestinationsToDB = async (destinations: any[]): Promise<void> => {
    if (!database) {
        console.error("Firebase not initialized");
        return;
    }
    try {
        await database.ref('destinations').set(destinations);
    } catch (error) {
        console.error("Error saving destinations to Firebase:", error);
    }
};

export const getDestinationsFromDB = async (): Promise<any[] | null> => {
    if (!database) {
        console.error("Firebase not initialized");
        return null;
    }
    const snapshot = await database.ref('destinations').get();
    if (snapshot.exists()) {
        return snapshot.val();
    }
    return null;
};

export const saveHeroImageToDB = async (imageUrl: string): Promise<void> => {
    if (!database) {
        console.error("Firebase not initialized");
        return;
    }
    try {
        await database.ref('heroImage/url').set(imageUrl);
    } catch (error) {
        console.error("Error saving hero image to Firebase:", error);
    }
};

export const getHeroImageFromDB = async (): Promise<string | null> => {
    if (!database) {
        console.error("Firebase not initialized");
        return null;
    }
    const snapshot = await database.ref('heroImage/url').get();
    if (snapshot.exists()) {
        return snapshot.val();
    }
    return null;
};
