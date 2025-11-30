
import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';
import { Download, Package, Eye, Wallet } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CardSkeleton } from '../components/ui/Skeleton';
import { Onboarding } from '../components/Onboarding';
import { SEO } from '../components/SEO';
import { LazyImage } from '../components/ui/LazyImage';

const ProcessingCard = () => {
  const { t } = useLanguage();
  const [progress, setProgress] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
        setProgress(p => {
            if (p >= 90) return 90; // Hold at 90 until actually complete
            return p + 5;
        });
        
        // Update text step every ~2 seconds (4 ticks * 500ms)
        if (progress % 20 === 0) {
            setStepIndex(prev => (prev + 1) % 5);
        }
    }, 500);

    return () => clearInterval(interval);
  }, [progress]);

  // Dynamic text based on current language
  const getStatusText = (index: number) => {
      const keys = ['step1', 'step2', 'step3', 'step4', 'step5'];
      return t(`processing.${keys[index]}`);
  };

  return (
    <div className="border border-gray-200 dark:border-gray-700 rounded-xl p-4 flex flex-col h-full bg-white dark:bg-gray-800 shadow-sm animate-pulse">
        <div className="aspect-square bg-gray-100 dark:bg-gray-900 rounded-lg mb-4 flex flex-col items-center justify-center p-4 relative overflow-hidden">
            <div className="w-12 h-12 border-4 border-brand-200 dark:border-brand-900 border-t-brand-500 rounded-full animate-spin mb-4"></div>
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">{getStatusText(stepIndex)}</p>
            
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 mt-2">
                <div className="bg-brand-500 h-1.5 rounded-full transition-all duration-300" style={{ width: `${progress}%` }}></div>
            </div>
        </div>
        <div className="mt-auto space-y-2">
            <div className="h-4 bg-gray-100 dark:bg-gray-700 rounded w-1/3"></div>
            <div className="h-8 bg-gray-100 dark:bg-gray-700 rounded w-full"></div>
        </div>
    </div>
  );
};

export const Dashboard = () => {
  const { user, tasks, orders, transactions } = useAuth();
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = React.useState<'ai' | 'hand' | 'wallet'>('ai');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
      // Simulate data fetching delay for Skeleton demo
      setTimeout(() => setLoading(false), 500);
  }, []);

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] pt-20 dark:text-white">
        <p className="text-gray-500 mb-4">Please log in to view your dashboard.</p>
        <Link to="/"><Button>Go Home</Button></Link>
      </div>
    );
  }

  return (
    <>
    <SEO title="Dashboard" />
    <Onboarding />
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 transition-colors">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{t('dashboard.title')}</h1>
        <div className="flex items-center space-x-4 rtl:space-x-reverse">
           <div className="text-right rtl:text-left hidden sm:block">
             <p className="text-sm text-gray-500 dark:text-gray-400">{t('dashboard.balance')}</p>
             <p className="text-2xl font-bold text-brand-600 dark:text-brand-400">{user.credits} Credits</p>
           </div>
           <Link to="/pricing"><Button variant="secondary" size="sm" className="dark:bg-gray-700 dark:text-white">{t('dashboard.topUp')}</Button></Link>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden min-h-[500px]">
        <div className="border-b border-gray-200 dark:border-gray-700 overflow-x-auto">
          <nav className="flex -mb-px">
            <button 
              onClick={() => setActiveTab('ai')}
              className={`whitespace-nowrap py-4 px-8 text-sm font-medium border-b-2 transition-colors ${activeTab === 'ai' ? 'border-brand-500 text-brand-600 dark:text-brand-400' : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:border-gray-300'}`}
            >
              {t('dashboard.tabAi')}
            </button>
            <button 
              onClick={() => setActiveTab('hand')}
              className={`whitespace-nowrap py-4 px-8 text-sm font-medium border-b-2 transition-colors ${activeTab === 'hand' ? 'border-brand-500 text-brand-600 dark:text-brand-400' : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:border-gray-300'}`}
            >
              {t('dashboard.tabHand')}
            </button>
            <button 
              onClick={() => setActiveTab('wallet')}
              className={`whitespace-nowrap py-4 px-8 text-sm font-medium border-b-2 transition-colors flex items-center ${activeTab === 'wallet' ? 'border-brand-500 text-brand-600 dark:text-brand-400' : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:border-gray-300'}`}
            >
              <Wallet className="w-4 h-4 mr-2 rtl:mr-0 rtl:ml-2"/>
              {t('dashboard.tabWallet')}
            </button>
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'ai' && (
            <div className="space-y-6">
              {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <CardSkeleton />
                    <CardSkeleton />
                    <CardSkeleton />
                </div>
              ) : tasks.length === 0 ? (
                <div className="text-center py-20 text-gray-400">
                  <Package className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>{t('dashboard.noTasks')}</p>
                  <Link to="/generate" className="text-brand-500 hover:underline mt-2 block">{t('dashboard.createFirst')}</Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {tasks.map(task => (
                     task.status === 'processing' || task.status === 'pending' ? (
                         <ProcessingCard key={task.id} />
                     ) : (
                        <div key={task.id} className="border border-gray-100 dark:border-gray-700 rounded-xl p-4 flex flex-col group bg-white dark:bg-gray-800 shadow-sm hover:shadow-md transition-shadow">
                        <Link to={`/result/${task.id}`}>
                            <div className="aspect-square bg-gray-100 dark:bg-gray-900 rounded-lg mb-4 overflow-hidden relative cursor-pointer">
                            {task.resultUrl ? (
                                <>
                                <LazyImage src={task.resultUrl} className="object-cover w-full h-full transition-transform group-hover:scale-105" alt="Result" />
                                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                    <Eye className="text-white w-8 h-8" />
                                </div>
                                </>
                            ) : (
                                <div className="flex items-center justify-center h-full text-gray-400">{t('dashboard.processing')}</div>
                            )}
                            <span className={`absolute top-2 right-2 rtl:right-auto rtl:left-2 px-2 py-1 rounded text-xs font-bold ${task.status === 'completed' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                {task.status}
                            </span>
                            </div>
                        </Link>
                        <div className="mt-auto">
                            <div className="flex justify-between items-center text-sm text-gray-500 dark:text-gray-400 mb-4">
                            <span>{new Date(task.createdAt).toLocaleDateString()}</span>
                            <span className="truncate max-w-[100px]">{task.style}</span>
                            </div>
                            {task.resultUrl && (
                            <div className="flex space-x-2">
                                <a href={task.resultUrl} download={`sketch-${task.id}.png`} className="flex-1">
                                <Button variant="outline" size="sm" className="w-full dark:bg-gray-700 dark:text-white dark:border-gray-600">
                                    <Download className="w-4 h-4 mr-2 rtl:mr-0 rtl:ml-2" /> {t('dashboard.save')}
                                </Button>
                                </a>
                            </div>
                            )}
                        </div>
                        </div>
                     )
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'hand' && (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                <thead className="bg-gray-50 dark:bg-gray-900">
                  <tr>
                    <th className="px-6 py-3 text-left rtl:text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">{t('dashboard.orderId')}</th>
                    <th className="px-6 py-3 text-left rtl:text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">{t('dashboard.date')}</th>
                    <th className="px-6 py-3 text-left rtl:text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">{t('dashboard.status')}</th>
                    <th className="px-6 py-3 text-left rtl:text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">{t('dashboard.action')}</th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                  {orders.map(order => (
                    <tr key={order.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">#{order.id.slice(0, 8)}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{new Date(order.createdAt).toLocaleDateString()}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                         <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                           {order.status}
                         </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {order.status === 'shipped' && order.resultUrl ? (
                          <a href={order.resultUrl} download={`commission-${order.id}.png`}>
                            <Button size="sm" variant="primary">
                              <Download className="w-4 h-4 mr-1 rtl:mr-0 rtl:ml-1"/> {t('dashboard.save')}
                            </Button>
                          </a>
                        ) : (
                          <Button variant="ghost" size="sm" disabled>{t('dashboard.processing')}</Button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {orders.length === 0 && (
                 <div className="text-center py-12 text-gray-400">
                    <p>{t('dashboard.noOrders')}</p>
                 </div>
              )}
            </div>
          )}

          {activeTab === 'wallet' && (
             <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                   <div className="bg-brand-50 dark:bg-brand-900/30 p-6 rounded-xl border border-brand-100 dark:border-brand-800">
                      <h4 className="text-brand-800 dark:text-brand-300 text-sm font-medium uppercase tracking-wide mb-2">{t('dashboard.currentBalance')}</h4>
                      <p className="text-4xl font-bold text-brand-600 dark:text-brand-400">{user.credits}</p>
                   </div>
                   <div className="bg-gray-50 dark:bg-gray-700 p-6 rounded-xl border border-gray-100 dark:border-gray-600">
                      <h4 className="text-gray-500 dark:text-gray-400 text-sm font-medium uppercase tracking-wide mb-2">{t('dashboard.totalSpent')}</h4>
                      <p className="text-4xl font-bold text-gray-700 dark:text-white">
                        {Math.abs(transactions.filter(t => t.amount < 0).reduce((sum, t) => sum + t.amount, 0))}
                      </p>
                   </div>
                </div>

                <div className="mt-8">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">{t('dashboard.history')}</h3>
                  <div className="overflow-hidden border border-gray-200 dark:border-gray-700 rounded-lg">
                    <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                      <thead className="bg-gray-50 dark:bg-gray-900">
                        <tr>
                          <th className="px-6 py-3 text-left rtl:text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">{t('dashboard.type')}</th>
                          <th className="px-6 py-3 text-left rtl:text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">{t('dashboard.desc')}</th>
                          <th className="px-6 py-3 text-left rtl:text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">{t('dashboard.date')}</th>
                          <th className="px-6 py-3 text-right rtl:text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">{t('dashboard.amount')}</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                        {transactions.map(tx => (
                          <tr key={tx.id}>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                                ${tx.type === 'purchase' || tx.type === 'bonus' ? 'bg-green-100 text-green-800' : ''}
                                ${tx.type === 'usage' ? 'bg-gray-100 text-gray-800' : ''}
                                ${tx.type === 'refund' ? 'bg-orange-100 text-orange-800' : ''}
                              `}>
                                {tx.type}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-300">{tx.description}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{new Date(tx.timestamp).toLocaleString()}</td>
                            <td className={`px-6 py-4 whitespace-nowrap text-sm font-bold text-right rtl:text-left ${tx.amount > 0 ? 'text-green-600' : 'text-gray-900 dark:text-white'}`}>
                              {tx.amount > 0 ? '+' : ''}{tx.amount}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
             </div>
          )}
        </div>
      </div>
    </div>
    </>
  );
};
