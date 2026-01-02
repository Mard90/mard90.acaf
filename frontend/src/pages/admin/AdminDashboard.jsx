import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { adminApi } from '../../services/api';
import {
  Activity,
  Calendar,
  FileText,
  Users,
  MessageSquare,
  TrendingUp,
  ArrowRight,
  Loader2
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [recentMessages, setRecentMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const [activitiesRes, eventsRes, blogRes, messagesRes] = await Promise.all([
        adminApi.getActivities(),
        adminApi.getEvents(),
        adminApi.getBlogPosts(),
        adminApi.getMessages(),
      ]);

      setStats({
        activities: activitiesRes.data.length,
        events: eventsRes.data.length,
        posts: blogRes.data.length,
        messages: messagesRes.data.filter(m => !m.read).length,
      });

      setRecentMessages(messagesRes.data.slice(0, 5));
    } catch (error) {
      console.error('Error loading dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-[hsl(340,65%,47%)]" />
      </div>
    );
  }

  const statCards = [
    { name: 'Atividades', value: stats?.activities || 0, icon: Activity, color: 'bg-blue-500', link: '/admin/atividades' },
    { name: 'Eventos', value: stats?.events || 0, icon: Calendar, color: 'bg-green-500', link: '/admin/eventos' },
    { name: 'Artigos', value: stats?.posts || 0, icon: FileText, color: 'bg-purple-500', link: '/admin/diario' },
    { name: 'Mensagens Não Lidas', value: stats?.messages || 0, icon: MessageSquare, color: 'bg-orange-500', link: '/admin/mensagens' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[hsl(25,40%,15%)]">Dashboard</h1>
        <p className="text-muted-foreground">Bem-vindo ao backoffice da ACAF</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link key={stat.name} to={stat.link}>
              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">{stat.name}</p>
                      <p className="text-3xl font-bold text-[hsl(25,40%,15%)]">{stat.value}</p>
                    </div>
                    <div className={`w-12 h-12 rounded-lg ${stat.color} flex items-center justify-center`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>

      {/* Recent Messages */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Mensagens Recentes</CardTitle>
          <Link to="/admin/mensagens" className="text-sm text-[hsl(340,65%,47%)] hover:underline flex items-center gap-1">
            Ver Todas
            <ArrowRight className="w-4 h-4" />
          </Link>
        </CardHeader>
        <CardContent>
          {recentMessages.length > 0 ? (
            <div className="space-y-4">
              {recentMessages.map((message) => (
                <div key={message.id} className={`p-4 rounded-lg ${message.read ? 'bg-gray-50' : 'bg-blue-50 border-l-4 border-blue-500'}`}>
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-medium text-[hsl(25,40%,15%)]">{message.name}</p>
                      <p className="text-sm text-muted-foreground">{message.email}</p>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {new Date(message.created_at).toLocaleDateString('pt-PT')}
                    </span>
                  </div>
                  <p className="text-sm font-medium mt-2">{message.subject}</p>
                  <p className="text-sm text-muted-foreground line-clamp-2 mt-1">{message.message}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground text-center py-8">Nenhuma mensagem recebida.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminDashboard;
