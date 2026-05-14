import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { initializeApp } from 'firebase/app';
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  type User,
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  setDoc,
  getDoc,
  updateDoc,
  deleteDoc,
  collection,
  addDoc,
  query,
  orderBy,
  limit,
  onSnapshot,
  serverTimestamp,
  increment,
  getDocs,
  arrayUnion,
  type DocumentData,
  type QuerySnapshot,
} from 'firebase/firestore';
import type { UserProfile, Post, Product, Message } from '@/types';

const firebaseConfig = {
  apiKey: "AIzaSyBvf5gI8aHGXUg2al8n7r04892O5K2fOZY",
  authDomain: "mohendideki-e04c6.firebaseapp.com",
  projectId: "mohendideki-e04c6",
  storageBucket: "mohendideki-e04c6.firebasestorage.app",
  messagingSenderId: "451968685138",
  appId: "1:451968685138:web:e559ed4cd91564134d3b8b",
  measurementId: "G-G4WN85Z9ZB"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

interface FirebaseContextType {
  user: User | null;
  profile: UserProfile | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (username: string, displayName: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (data: Partial<UserProfile>) => Promise<void>;
  deleteProfile: () => Promise<void>;
  publishPost: (text: string) => Promise<void>;
  likePost: (postId: string) => Promise<void>;
  deletePost: (postId: string) => Promise<void>;
  addProduct: (name: string, price: string, image: string) => Promise<void>;
  sendMessage: (text: string) => Promise<void>;
  addFriend: (friendUid: string) => Promise<void>;
  savePrivacy: (privacy: UserProfile['privacy']) => Promise<void>;
  posts: Post[];
  products: Product[];
  messages: Message[];
  users: UserProfile[];
  userCount: number;
  postCount: number;
  productCount: number;
  listenPosts: () => (() => void);
  listenProducts: () => (() => void);
  listenMessages: () => (() => void);
  loadUsers: () => Promise<void>;
  updateCounters: () => Promise<void>;
}

const FirebaseContext = createContext<FirebaseContextType | null>(null);

export function FirebaseProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [posts, setPosts] = useState<Post[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [userCount, setUserCount] = useState(0);
  const [postCount, setPostCount] = useState(0);
  const [productCount, setProductCount] = useState(0);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      
      if (firebaseUser) {
        try {
          const userRef = doc(db, 'users', firebaseUser.uid);
          const snap = await getDoc(userRef);
          
          if (!snap.exists()) {
            const fallbackUsername = firebaseUser.email?.split('@')[0].toLowerCase().replace(/[^a-z0-9_.]/g, '_').slice(0, 20) || 'user';
            const newProfile: Omit<UserProfile, 'createdAt' | 'updatedAt'> = {
              uid: firebaseUser.uid,
              username: fallbackUsername,
              displayName: fallbackUsername,
              email: firebaseUser.email || '',
              bio: 'Nouveau membre MIDK WORLD.',
              privacy: { publicProfile: false, searchable: true },
              stats: { posts: 0, likes: 0, products: 0 },
              friends: [],
            };
            await setDoc(userRef, { ...newProfile, createdAt: serverTimestamp(), updatedAt: serverTimestamp() });
            setProfile(newProfile as UserProfile);
          } else {
            setProfile(snap.data() as UserProfile);
          }
        } catch (error) {
          console.error('Auth state error:', error);
          await signOut(auth);
        }
      } else {
        setProfile(null);
      }
      
      setLoading(false);
    });
    
    return () => unsub();
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    await signInWithEmailAndPassword(auth, email.toLowerCase().trim(), password);
  }, []);

  const register = useCallback(async (username: string, displayName: string, email: string, password: string) => {
    const cleanUsername = username.trim().toLowerCase();
    const usernameRef = doc(db, 'usernames', cleanUsername);
    const usernameSnap = await getDoc(usernameRef);
    if (usernameSnap.exists()) {
      throw new Error('Ce nom d\'utilisateur est déjà pris.');
    }

    const cred = await createUserWithEmailAndPassword(auth, email.trim().toLowerCase(), password);
    const uid = cred.user.uid;

    const newProfile: Omit<UserProfile, 'createdAt' | 'updatedAt'> = {
      uid,
      username: cleanUsername,
      displayName: displayName.trim(),
      email: email.trim().toLowerCase(),
      bio: 'Nouveau membre MIDK WORLD.',
      privacy: { publicProfile: false, searchable: true },
      stats: { posts: 0, likes: 0, products: 0 },
      friends: [],
    };

    await setDoc(doc(db, 'users', uid), { ...newProfile, createdAt: serverTimestamp(), updatedAt: serverTimestamp() });
    await setDoc(usernameRef, { uid, username: cleanUsername, createdAt: serverTimestamp() });
  }, []);

  const logout = useCallback(async () => {
    await signOut(auth);
  }, []);

  const updateProfile = useCallback(async (data: Partial<UserProfile>) => {
    if (!user) return;
    await updateDoc(doc(db, 'users', user.uid), { ...data, updatedAt: serverTimestamp() });
    setProfile(prev => prev ? { ...prev, ...data } : null);
  }, [user]);

  const deleteProfile = useCallback(async () => {
    if (!user) return;
    await deleteDoc(doc(db, 'users', user.uid));
    await signOut(auth);
  }, [user]);

  const publishPost = useCallback(async (text: string) => {
    if (!user || !profile) return;
    await addDoc(collection(db, 'posts'), {
      authorId: user.uid,
      authorName: profile.displayName,
      authorUsername: profile.username,
      text,
      likes: 0,
      createdAt: serverTimestamp(),
    });
    await updateDoc(doc(db, 'users', user.uid), {
      'stats.posts': increment(1),
      updatedAt: serverTimestamp(),
    });
  }, [user, profile]);

  const likePost = useCallback(async (postId: string) => {
    await updateDoc(doc(db, 'posts', postId), { likes: increment(1) });
  }, []);

  const deletePost = useCallback(async (postId: string) => {
    await deleteDoc(doc(db, 'posts', postId));
  }, []);

  const addProduct = useCallback(async (name: string, price: string, image: string) => {
    if (!user || !profile) return;
    await addDoc(collection(db, 'products'), {
      sellerId: user.uid,
      sellerName: profile.displayName,
      name: name.trim(),
      price: price.trim(),
      image: image.trim(),
      status: 'available',
      createdAt: serverTimestamp(),
    });
    await updateDoc(doc(db, 'users', user.uid), {
      'stats.products': increment(1),
      updatedAt: serverTimestamp(),
    });
  }, [user, profile]);

  const sendMessage = useCallback(async (text: string) => {
    if (!user) return;
    await addDoc(collection(db, 'users', user.uid, 'messages'), {
      text: text.trim(),
      createdAt: serverTimestamp(),
    });
  }, [user]);

  const addFriend = useCallback(async (friendUid: string) => {
    if (!user) return;
    await updateDoc(doc(db, 'users', user.uid), {
      friends: arrayUnion(friendUid),
      updatedAt: serverTimestamp(),
    });
  }, [user]);

  const savePrivacy = useCallback(async (privacy: UserProfile['privacy']) => {
    if (!user) return;
    await updateDoc(doc(db, 'users', user.uid), {
      privacy,
      updatedAt: serverTimestamp(),
    });
    setProfile(prev => prev ? { ...prev, privacy } : null);
  }, [user]);

  const listenPosts = useCallback(() => {
    const unsub = onSnapshot(
      query(collection(db, 'posts'), orderBy('createdAt', 'desc'), limit(50)),
      (snapshot: QuerySnapshot<DocumentData>) => {
        const postsData: Post[] = [];
        snapshot.forEach((doc) => {
          postsData.push({ id: doc.id, ...doc.data() } as Post);
        });
        setPosts(postsData);
      },
      (error) => console.error('Posts listener error:', error)
    );
    return unsub;
  }, []);

  const listenProducts = useCallback(() => {
    const unsub = onSnapshot(
      query(collection(db, 'products'), orderBy('createdAt', 'desc'), limit(40)),
      (snapshot: QuerySnapshot<DocumentData>) => {
        const productsData: Product[] = [];
        snapshot.forEach((doc) => {
          productsData.push({ id: doc.id, ...doc.data() } as Product);
        });
        setProducts(productsData);
      },
      (error) => console.error('Products listener error:', error)
    );
    return unsub;
  }, []);

  const listenMessages = useCallback(() => {
    if (!user) return () => {};
    const unsub = onSnapshot(
      query(collection(db, 'users', user.uid, 'messages'), orderBy('createdAt', 'desc'), limit(20)),
      (snapshot: QuerySnapshot<DocumentData>) => {
        const messagesData: Message[] = [];
        snapshot.forEach((doc) => {
          messagesData.push({ id: doc.id, ...doc.data() } as Message);
        });
        setMessages(messagesData);
      },
      (error) => console.error('Messages listener error:', error)
    );
    return unsub;
  }, [user]);

  const loadUsers = useCallback(async () => {
    const snapshot = await getDocs(query(collection(db, 'users'), limit(40)));
    const usersData: UserProfile[] = [];
    snapshot.forEach((doc) => {
      const data = doc.data() as UserProfile;
      if (data.uid !== user?.uid) {
        usersData.push(data);
      }
    });
    setUsers(usersData);
  }, [user]);

  const updateCounters = useCallback(async () => {
    try {
      const [usersSnap, postsSnap, productsSnap] = await Promise.all([
        getDocs(query(collection(db, 'users'), limit(100))),
        getDocs(query(collection(db, 'posts'), limit(100))),
        getDocs(query(collection(db, 'products'), limit(100))),
      ]);
      setUserCount(usersSnap.size);
      setPostCount(postsSnap.size);
      setProductCount(productsSnap.size);
    } catch (_) {}
  }, []);

  const value: FirebaseContextType = {
    user,
    profile,
    loading,
    login,
    register,
    logout,
    updateProfile,
    deleteProfile,
    publishPost,
    likePost,
    deletePost,
    addProduct,
    sendMessage,
    addFriend,
    savePrivacy,
    posts,
    products,
    messages,
    users,
    userCount,
    postCount,
    productCount,
    listenPosts,
    listenProducts,
    listenMessages,
    loadUsers,
    updateCounters,
  };

  return (
    <FirebaseContext.Provider value={value}>
      {children}
    </FirebaseContext.Provider>
  );
}

export function useFirebase() {
  const context = useContext(FirebaseContext);
  if (!context) {
    throw new Error('useFirebase must be used within a FirebaseProvider');
  }
  return context;
}

export { auth, db };
