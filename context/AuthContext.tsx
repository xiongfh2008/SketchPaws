
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, AiTask, HandDrawnOrder, Transaction } from '../types';
import { supabase } from '../lib/supabaseClient';
import { useNotification } from './NotificationContext';

interface AuthContextType {
  user: User | null;
  tasks: AiTask[];
  orders: HandDrawnOrder[];
  transactions: Transaction[];
  isLocalMode: boolean; // Exposed for components to decide between Cloud/Local logic
  loginWithProvider: (provider: 'google' | 'apple') => Promise<void>;
  loginAsAdmin: () => Promise<void>;
  loginAsGuest: () => Promise<void>;
  logout: () => Promise<void>;
  deductCredits: (amount: number, description: string) => Promise<boolean>;
  addCredits: (amount: number, description: string, type: Transaction['type']) => Promise<void>;
  addTask: (task: Omit<AiTask, 'createdAt'>) => Promise<void>;
  updateTask: (taskId: string, updates: Partial<AiTask>) => Promise<void>;
  addOrder: (order: Omit<HandDrawnOrder, 'createdAt'>) => Promise<void>;
  updateOrder: (orderId: string, updates: Partial<HandDrawnOrder>) => Promise<void>;
  updateProfile: (updates: Partial<User>) => Promise<void>;
  refreshUserData: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }: { children?: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [tasks, setTasks] = useState<AiTask[]>([]);
  const [orders, setOrders] = useState<HandDrawnOrder[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const { addNotification } = useNotification();
  
  // Flag to track if we are in "Local Demo Mode" (Supabase failed)
  const [isLocalMode, setIsLocalMode] = useState(false);

  // 1. Listen for Auth State Changes
  useEffect(() => {
    // Check active session
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setIsLocalMode(false);
        fetchProfile(session.user.id, session.user.email || '');
      } else {
        // If no session, check if we were in local mode before page reload
        const localUser = localStorage.getItem('sketchpaws_local_user');
        if (localUser) {
            setIsLocalMode(true);
            setUser(JSON.parse(localUser));
            // Trigger load of local data
            setTimeout(() => refreshUserData(JSON.parse(localUser).id, true), 100);
        }
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setIsLocalMode(false);
        fetchProfile(session.user.id, session.user.email || '');
      } else if (!isLocalMode) { // Only clear if we aren't explicitly in local mode
        setUser(null);
        setTasks([]);
        setOrders([]);
        setTransactions([]);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  // 2. Fetch Profile & Data
  const fetchProfile = async (userId: string, email: string) => {
    try {
      const { data: profile, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();

      if (profile) {
        setUser({
          id: profile.id,
          email: profile.email || email,
          name: profile.full_name || email.split('@')[0],
          credits: profile.credits,
          isAdmin: profile.is_admin,
          avatar_url: profile.avatar_url
        });
        refreshUserData(userId);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const refreshUserData = async (forceUserId?: string, forceLocal?: boolean) => {
    const currentUserId = forceUserId || user?.id;
    if (!currentUserId) return;

    if (isLocalMode || forceLocal) {
        // Load from LocalStorage if in local mode
        const t = JSON.parse(localStorage.getItem('sketchpaws_local_tasks') || '[]');
        const o = JSON.parse(localStorage.getItem('sketchpaws_local_orders') || '[]');
        const tx = JSON.parse(localStorage.getItem('sketchpaws_local_txs') || '[]');
        setTasks(t);
        setOrders(o);
        setTransactions(tx);
        return;
    }
    
    // Tasks
    const { data: tasksData } = await supabase
      .from('tasks')
      .select('*')
      .order('created_at', { ascending: false });
      
    if (tasksData) {
      setTasks(tasksData.map(t => ({
        ...t,
        imageUrl: t.image_url,
        resultUrl: t.result_url,
        customPrompt: t.custom_prompt,
        createdAt: new Date(t.created_at).getTime()
      })));
    }

    // Orders
    const { data: ordersData } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false });

    if (ordersData) {
      setOrders(ordersData.map(o => ({
        ...o,
        imageUrl: o.image_url,
        resultUrl: o.result_url,
        createdAt: new Date(o.created_at).getTime()
      })));
    }

    // Transactions
    const { data: txData } = await supabase
      .from('transactions')
      .select('*')
      .order('created_at', { ascending: false });

    if (txData) {
      setTransactions(txData.map(t => ({
        ...t,
        userId: t.user_id,
        timestamp: new Date(t.created_at).getTime()
      })));
    }
  };

  // --- Actions ---

  const loginWithProvider = async (provider: 'google' | 'apple') => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: window.location.origin,
      },
    });
    if (error) {
        if (error.message.includes('not enabled') || error.message.includes('Unsupported provider')) {
            throw new Error(`Google Login is not configured. Please use the "Guest (Demo)" button.`);
        }
        throw error;
    }
  };

  const loginAsAdmin = async () => {
    const email = 'super_admin@demo.com';
    const password = 'password123';

    // Try Login
    const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
    
    // If user doesn't exist, try to Register
    if (signInError) {
       const { error: signUpError } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { full_name: 'Super Admin' } }
       });
       
       if (signUpError) {
           if (signUpError.message.includes("Email signups are disabled")) {
                alert("Cannot create Admin on Supabase (Signups Disabled). Logging you in as Local Admin for testing.");
                enableLocalMode(true);
                return;
           }
           if (signUpError.message.includes("already registered")) {
                throw new Error("Admin account exists but login failed. Check password.");
           }
           throw signUpError; 
       }
       
       // Retry Login
       const { error: retryError } = await supabase.auth.signInWithPassword({ email, password });
       if (retryError) throw retryError;
       
       alert("Created Admin account! Go to Supabase table 'profiles' and set is_admin=true manually.");
    }
  };

  const loginAsGuest = async () => {
    const email = 'visitor@demo.com';
    const password = 'password123';

    // 1. Try Login
    const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });

    // 2. If Login Fails, Try Register
    if (signInError) {
        const { error: signUpError } = await supabase.auth.signUp({
            email,
            password,
            options: { data: { full_name: 'Guest Visitor' } }
        });

        if (signUpError) {
            // FALLBACK: If Supabase prevents signup, enable LOCAL MODE
            if (signUpError.message.includes("Email signups are disabled")) {
                addNotification("Cloud signups disabled. Entering Offline Demo Mode.", "info");
                enableLocalMode(false);
                return;
            }
            if (signUpError.message.includes("Email not confirmed")) {
                alert("Supabase setting 'Confirm email' is ON. Please disable it.");
            }
            throw signUpError;
        }

        // 3. Retry Login
        const { error: retryError } = await supabase.auth.signInWithPassword({ email, password });
        if (retryError) throw retryError;
    }
  };

  // Helper to setup a Fake Local User
  const enableLocalMode = (isAdmin: boolean) => {
      setIsLocalMode(true);
      const mockUser: User = {
          id: 'local-mock-id-' + Date.now(),
          email: isAdmin ? 'admin@local.demo' : 'guest@local.demo',
          name: isAdmin ? 'Local Admin' : 'Local Guest',
          credits: 100,
          isAdmin: isAdmin
      };
      setUser(mockUser);
      localStorage.setItem('sketchpaws_local_user', JSON.stringify(mockUser));
      refreshUserData(mockUser.id, true);
  };

  const logout = async () => {
    if (isLocalMode) {
        setIsLocalMode(false);
        localStorage.removeItem('sketchpaws_local_user');
        setUser(null);
        setTasks([]);
        setOrders([]);
        setTransactions([]);
    } else {
        await supabase.auth.signOut();
        setUser(null);
    }
  };

  const deductCredits = async (amount: number, description: string): Promise<boolean> => {
    if (!user) return false;
    
    if (user.credits < amount) return false;
    const newBalance = user.credits - amount;
    setUser({ ...user, credits: newBalance }); // Optimistic

    if (isLocalMode) {
        // Save to local storage
        localStorage.setItem('sketchpaws_local_user', JSON.stringify({ ...user, credits: newBalance }));
        // Mock Transaction
        const tx: Transaction = {
             id: crypto.randomUUID(),
             userId: user.id,
             amount: -amount,
             type: 'usage',
             description,
             timestamp: Date.now()
        };
        const txs = [...transactions, tx];
        setTransactions(txs);
        localStorage.setItem('sketchpaws_local_txs', JSON.stringify(txs));
        return true;
    }

    // Real Supabase
    try {
      const { error: txError } = await supabase.from('transactions').insert({
          user_id: user.id,
          amount: -amount,
          type: 'usage',
          description
        });
      if (txError) throw txError;
      const { error: profileError } = await supabase.from('profiles').update({ credits: newBalance }).eq('id', user.id);
      if (profileError) throw profileError;
      return true;
    } catch (e) {
      console.error(e);
      setUser({ ...user, credits: user.credits }); // Revert
      return false;
    }
  };

  const addCredits = async (amount: number, description: string, type: Transaction['type']) => {
    if (!user) return;
    const newBalance = user.credits + amount;
    setUser({ ...user, credits: newBalance });

    if (isLocalMode) {
         localStorage.setItem('sketchpaws_local_user', JSON.stringify({ ...user, credits: newBalance }));
         const tx: Transaction = {
             id: crypto.randomUUID(),
             userId: user.id,
             amount,
             type,
             description,
             timestamp: Date.now()
        };
        const txs = [...transactions, tx];
        setTransactions(txs);
        localStorage.setItem('sketchpaws_local_txs', JSON.stringify(txs));
        return;
    }

    await supabase.from('transactions').insert({ user_id: user.id, amount, type, description });
    await supabase.from('profiles').update({ credits: newBalance }).eq('id', user.id);
  };

  const addTask = async (task: Omit<AiTask, 'createdAt'>) => {
    if (!user) return;
    
    if (isLocalMode) {
        const newTask: AiTask = { ...task, createdAt: Date.now() };
        const newTasks = [newTask, ...tasks];
        setTasks(newTasks);
        localStorage.setItem('sketchpaws_local_tasks', JSON.stringify(newTasks));
        return;
    }

    const { error } = await supabase.from('tasks').insert({
      id: task.id,
      user_id: user.id,
      image_url: task.imageUrl,
      style: task.style,
      resolution: task.resolution,
      status: task.status,
      cost: task.cost,
      custom_prompt: task.customPrompt
    });

    if (error) {
        console.error("Failed to add task", error);
        addNotification("Failed to save task", "error");
    } else {
        refreshUserData();
    }
  };

  const updateTask = async (taskId: string, updates: Partial<AiTask>) => {
    if (isLocalMode) {
        const newTasks = tasks.map(t => t.id === taskId ? { ...t, ...updates } : t);
        setTasks(newTasks);
        localStorage.setItem('sketchpaws_local_tasks', JSON.stringify(newTasks));
        return;
    }

    const dbUpdates: any = {};
    if (updates.status) dbUpdates.status = updates.status;
    if (updates.resultUrl) dbUpdates.result_url = updates.resultUrl;
    const { error } = await supabase.from('tasks').update(dbUpdates).eq('id', taskId);
    if (error) console.error("Update task failed", error);
    else refreshUserData();
  };

  const addOrder = async (order: Omit<HandDrawnOrder, 'createdAt'>) => {
    if (!user) return;
    
    if (isLocalMode) {
        const newOrder: HandDrawnOrder = { ...order, createdAt: Date.now() };
        const newOrders = [newOrder, ...orders];
        setOrders(newOrders);
        localStorage.setItem('sketchpaws_local_orders', JSON.stringify(newOrders));
        return;
    }

    const { error } = await supabase.from('orders').insert({
      id: order.id,
      user_id: user.id,
      image_url: order.imageUrl,
      style: order.style,
      requirements: order.requirements,
      status: order.status,
      cost: order.cost
    });

    if (error) addNotification("Failed to create order", "error");
    else refreshUserData();
  };

  const updateOrder = async (orderId: string, updates: Partial<HandDrawnOrder>) => {
    if (isLocalMode) {
        const newOrders = orders.map(o => o.id === orderId ? { ...o, ...updates } : o);
        setOrders(newOrders);
        localStorage.setItem('sketchpaws_local_orders', JSON.stringify(newOrders));
        return;
    }
    const dbUpdates: any = {};
    if (updates.status) dbUpdates.status = updates.status;
    if (updates.resultUrl) dbUpdates.result_url = updates.resultUrl;
    await supabase.from('orders').update(dbUpdates).eq('id', orderId);
    refreshUserData();
  };

  const updateProfile = async (updates: Partial<User>) => {
    if (!user) return;
    
    if (isLocalMode) {
        const newUser = { ...user, ...updates };
        setUser(newUser);
        localStorage.setItem('sketchpaws_local_user', JSON.stringify(newUser));
        addNotification("Profile updated (Local)", "success");
        return;
    }

    const dbUpdates: any = {};
    if (updates.name) dbUpdates.full_name = updates.name;
    if (updates.email) dbUpdates.email = updates.email;
    if (updates.avatar_url) dbUpdates.avatar_url = updates.avatar_url;

    const { error } = await supabase.from('profiles').update(dbUpdates).eq('id', user.id);

    if (error) addNotification("Failed to update profile", "error");
    else {
        setUser({ ...user, ...updates });
        addNotification("Profile updated", "success");
    }
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      tasks, 
      orders, 
      transactions,
      isLocalMode,
      loginWithProvider,
      loginAsAdmin,
      loginAsGuest,
      logout, 
      deductCredits, 
      addCredits, 
      addTask,
      updateTask,
      addOrder,
      updateOrder,
      updateProfile,
      refreshUserData
    }}>
      {children}
    </AuthContext.Provider>
  );
};
