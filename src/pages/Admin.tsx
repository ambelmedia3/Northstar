import { useState, useEffect } from 'react';
import { collection, query, orderBy, onSnapshot, doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { onAuthStateChanged } from 'firebase/auth';
import { db, auth, loginWithGoogle, logout } from '../firebase';
import { Mail, Trash2, CheckCircle, Clock } from 'lucide-react';

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string;
    email?: string | null;
    emailVerified?: boolean;
    isAnonymous?: boolean;
    tenantId?: string | null;
    providerInfo?: {
      providerId: string;
      displayName: string | null;
      email: string | null;
      photoUrl: string | null;
    }[];
  }
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData.map(provider => ({
        providerId: provider.providerId,
        displayName: provider.displayName,
        email: provider.email,
        photoUrl: provider.photoURL
      })) || []
    },
    operationType,
    path
  }
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

interface Message {
  id: string;
  name: string;
  email: string;
  phone: string;
  projectDescription: string;
  status: 'new' | 'read';
  createdAt: any;
}

export default function Admin() {
  const [user, setUser] = useState<any>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (!currentUser) {
        setLoading(false);
      }
    });
    return () => unsubscribeAuth();
  }, []);

  useEffect(() => {
    if (!user) return;

    const q = query(collection(db, 'messages'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const msgs: Message[] = [];
      snapshot.forEach((doc) => {
        msgs.push({ id: doc.id, ...doc.data() } as Message);
      });
      setMessages(msgs);
      setLoading(false);
    }, (error) => {
      setLoading(false);
      handleFirestoreError(error, OperationType.LIST, 'messages');
    });

    return () => unsubscribe();
  }, [user]);

  const markAsRead = async (id: string) => {
    try {
      await updateDoc(doc(db, 'messages', id), { status: 'read' });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `messages/${id}`);
    }
  };

  const deleteMessage = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'messages', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `messages/${id}`);
    }
  };

  if (loading) {
    return <div className="py-20 text-center">Loading...</div>;
  }

  if (!user) {
    return (
      <div className="py-32 bg-slate-50 flex items-center justify-center">
        <div className="bg-white p-10 rounded-xl shadow-md text-center max-w-md w-full">
          <h1 className="text-2xl font-bold text-[#0a192f] mb-6">Admin Login</h1>
          <p className="text-slate-600 mb-8">Please sign in with your authorized Google account to view messages.</p>
          <button
            onClick={loginWithGoogle}
            className="w-full bg-[#0a192f] text-white py-3 rounded-md font-bold hover:bg-[#d4af37] hover:text-[#0a192f] transition-colors"
          >
            Sign in with Google
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-[#0a192f]">Admin Dashboard</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-slate-600">Logged in as {user.email}</span>
            <button
              onClick={logout}
              className="text-sm bg-slate-200 text-slate-700 px-4 py-2 rounded hover:bg-slate-300 transition-colors"
            >
              Logout
            </button>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-200 flex justify-between items-center bg-slate-50">
            <h2 className="text-xl font-bold text-[#0a192f] flex items-center gap-2">
              <Mail className="h-5 w-5 text-[#d4af37]" /> Contact Messages
            </h2>
            <span className="bg-[#d4af37] text-[#0a192f] text-xs font-bold px-3 py-1 rounded-full">
              {messages.filter(m => m.status === 'new').length} New
            </span>
          </div>

          {messages.length === 0 ? (
            <div className="p-12 text-center text-slate-500">
              No messages found.
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {messages.map((msg) => (
                <div key={msg.id} className={`p-6 transition-colors ${msg.status === 'new' ? 'bg-blue-50/30' : 'bg-white'}`}>
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-bold text-lg text-[#0a192f] flex items-center gap-2">
                        {msg.name}
                        {msg.status === 'new' && (
                          <span className="bg-blue-100 text-blue-800 text-[10px] uppercase font-bold px-2 py-0.5 rounded">New</span>
                        )}
                      </h3>
                      <div className="text-sm text-slate-500 mt-1 flex flex-wrap gap-4">
                        <span><a href={`mailto:${msg.email}`} className="hover:text-[#d4af37]">{msg.email}</a></span>
                        {msg.phone && <span><a href={`tel:${msg.phone}`} className="hover:text-[#d4af37]">{msg.phone}</a></span>}
                        <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {msg.createdAt?.toDate().toLocaleString()}</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      {msg.status === 'new' && (
                        <button
                          onClick={() => markAsRead(msg.id)}
                          className="p-2 text-slate-400 hover:text-green-600 transition-colors"
                          title="Mark as read"
                        >
                          <CheckCircle className="h-5 w-5" />
                        </button>
                      )}
                      <button
                        onClick={() => deleteMessage(msg.id)}
                        className="p-2 text-slate-400 hover:text-red-600 transition-colors"
                        title="Delete message"
                      >
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-md border border-slate-100 text-slate-700 whitespace-pre-wrap text-sm">
                    {msg.projectDescription}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
