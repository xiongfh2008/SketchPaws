
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/Button';
import { HandDrawnOrder } from '../types';
import { Shield, Package, PenTool, Users, Upload, ExternalLink, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useNotification } from '../context/NotificationContext';
import { uploadFileToSupabase } from '../services/geminiService';

export const Admin = () => {
  const { user, tasks, orders, updateOrder } = useAuth();
  const { addNotification } = useNotification();
  const [activeTab, setActiveTab] = useState<'orders' | 'tasks' | 'users'>('orders');
  const [isUploading, setIsUploading] = useState(false);

  if (!user || !user.isAdmin) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] pt-20">
        <Shield className="w-16 h-16 text-gray-300 mb-4" />
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Access Denied</h1>
        <p className="text-gray-500 mb-4">You do not have permission to view this page.</p>
        <Link to="/"><Button>Go Home</Button></Link>
      </div>
    );
  }

  const handleStatusChange = (orderId: string, newStatus: HandDrawnOrder['status']) => {
    updateOrder(orderId, { status: newStatus });
    addNotification(`Order status updated to ${newStatus}`, 'info');
  };

  const handleFileUpload = async (orderId: string) => {
    // Create a hidden file input to trigger upload
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    
    input.onchange = async (e: any) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setIsUploading(true);
        try {
            // Upload to Supabase
            const resultUrl = await uploadFileToSupabase(file, 'commissions-done');
            
            // Update Order
            await updateOrder(orderId, { 
                status: 'shipped',
                resultUrl: resultUrl 
            });
            
            addNotification("Artwork uploaded and Order marked as shipped!", 'success');
            setTimeout(() => {
                addNotification("System: Email notification sent to user.", 'info');
            }, 1000);

        } catch (error) {
            console.error(error);
            addNotification("Failed to upload artwork.", 'error');
        } finally {
            setIsUploading(false);
        }
    };
    
    input.click();
  };

  const handleSendEmail = (email: string) => {
      addNotification(`Simulation: Email sent to ${email}`, 'success');
  };

  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800',
    assigned: 'bg-blue-100 text-blue-800',
    drawing: 'bg-purple-100 text-purple-800',
    shipped: 'bg-green-100 text-green-800'
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center space-x-3 mb-8">
        <Shield className="w-8 h-8 text-brand-600" />
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Admin Dashboard</h1>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden min-h-[600px]">
        {/* Admin Navigation */}
        <div className="border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900">
          <nav className="flex -mb-px px-4">
            <button 
              onClick={() => setActiveTab('orders')}
              className={`py-4 px-6 text-sm font-medium border-b-2 flex items-center ${activeTab === 'orders' ? 'border-brand-500 text-brand-600 dark:text-brand-400' : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'}`}
            >
              <PenTool className="w-4 h-4 mr-2" />
              Hand-Drawn Orders
              <span className="ml-2 bg-brand-100 dark:bg-brand-900 text-brand-600 dark:text-brand-300 py-0.5 px-2 rounded-full text-xs">{orders.length}</span>
            </button>
            <button 
              onClick={() => setActiveTab('tasks')}
              className={`py-4 px-6 text-sm font-medium border-b-2 flex items-center ${activeTab === 'tasks' ? 'border-brand-500 text-brand-600 dark:text-brand-400' : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'}`}
            >
              <Package className="w-4 h-4 mr-2" />
              AI Tasks
              <span className="ml-2 bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300 py-0.5 px-2 rounded-full text-xs">{tasks.length}</span>
            </button>
            <button 
              onClick={() => setActiveTab('users')}
              className={`py-4 px-6 text-sm font-medium border-b-2 flex items-center ${activeTab === 'users' ? 'border-brand-500 text-brand-600 dark:text-brand-400' : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'}`}
            >
              <Users className="w-4 h-4 mr-2" />
              Users
            </button>
          </nav>
        </div>

        <div className="p-6">
          {/* ORDERS TAB */}
          {activeTab === 'orders' && (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                <thead className="bg-gray-50 dark:bg-gray-900">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Image</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Order ID</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Requirements</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                  {orders.map(order => (
                    <tr key={order.id}>
                      <td className="px-6 py-4">
                        <div className="h-12 w-12 rounded bg-gray-100 dark:bg-gray-700 overflow-hidden cursor-pointer" onClick={() => window.open(order.imageUrl)}>
                            <img src={order.imageUrl} alt="Ref" className="object-cover w-full h-full" />
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-900 dark:text-gray-300">
                        {order.id.slice(0, 8)}...
                        <div className="text-xs text-gray-400 mt-1">{new Date(order.createdAt).toLocaleDateString()}</div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400 max-w-xs truncate">
                        {order.requirements || "No specific requirements"}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${statusColors[order.status]}`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <div className="flex space-x-2">
                           <Button 
                             size="sm" 
                             variant="outline"
                             onClick={() => handleStatusChange(order.id, 'drawing')}
                             disabled={order.status === 'drawing' || order.status === 'shipped'}
                             className="dark:border-gray-600 dark:text-gray-300"
                           >
                             Assign
                           </Button>
                           
                           {order.status === 'shipped' ? (
                             <a href={order.resultUrl} target="_blank" rel="noreferrer">
                               <Button size="sm" variant="ghost" className="dark:text-gray-300">
                                 <ExternalLink className="w-4 h-4 mr-1"/> Art
                               </Button>
                             </a>
                           ) : (
                             <Button 
                              size="sm" 
                              className="bg-green-600 hover:bg-green-700 text-white"
                              onClick={() => handleFileUpload(order.id)}
                              isLoading={isUploading}
                            >
                              <Upload className="w-4 h-4 mr-1"/> Finish
                            </Button>
                           )}
                        </div>
                      </td>
                    </tr>
                  ))}
                  {orders.length === 0 && (
                    <tr>
                      <td colSpan={5} className="px-6 py-12 text-center text-gray-400">
                        No active orders.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}

          {/* TASKS TAB */}
          {activeTab === 'tasks' && (
            <div className="overflow-x-auto">
               <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                <thead className="bg-gray-50 dark:bg-gray-900">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Task ID</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Style / Resolution</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Result</th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                  {tasks.map(task => (
                    <tr key={task.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-900 dark:text-gray-300">
                        <Link to={`/result/${task.id}`} className="hover:underline text-brand-600 dark:text-brand-400">
                          {task.id.slice(0, 8)}...
                        </Link>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                        <div className="font-medium">{task.style}</div>
                        <div className="text-xs text-gray-400">{task.resolution}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                         <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${task.status === 'completed' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'}`}>
                           {task.status}
                         </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {task.resultUrl && (
                          <a href={task.resultUrl} target="_blank" rel="noreferrer" className="text-brand-600 dark:text-brand-400 hover:text-brand-800 dark:hover:text-brand-300 text-sm font-medium">
                            View Image
                          </a>
                        )}
                      </td>
                    </tr>
                  ))}
                  {tasks.length === 0 && (
                    <tr>
                      <td colSpan={4} className="px-6 py-12 text-center text-gray-400">
                        No AI tasks found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}

           {/* USERS TAB */}
           {activeTab === 'users' && (
             <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-6">
               <div className="flex items-center justify-between mb-4">
                 <h3 className="text-lg font-medium text-gray-900 dark:text-white">Registered Users</h3>
               </div>
               
               <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4 flex items-center justify-between">
                 <div className="flex items-center">
                    <div className="h-10 w-10 rounded-full bg-brand-100 dark:bg-brand-900 flex items-center justify-center text-brand-600 dark:text-brand-400 font-bold">
                      {user.name.charAt(0)}
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900 dark:text-white">{user.name} {user.isAdmin && <span className="text-xs bg-red-100 text-red-800 px-1.5 py-0.5 rounded ml-2">Admin</span>}</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">{user.email}</div>
                    </div>
                 </div>
                 <div className="text-right flex items-center space-x-4">
                    <div>
                        <div className="text-sm font-bold text-gray-900 dark:text-white">{user.credits} Credits</div>
                    </div>
                    <Button size="sm" variant="outline" onClick={() => handleSendEmail(user.email)} className="dark:bg-gray-700 dark:text-gray-300 dark:border-gray-600">
                        <Mail className="w-4 h-4"/>
                    </Button>
                 </div>
               </div>
             </div>
           )}
        </div>
      </div>
    </div>
  );
};
