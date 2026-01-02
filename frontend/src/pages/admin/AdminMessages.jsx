import React, { useState, useEffect } from 'react';
import { adminApi } from '../../services/api';
import { Check, Trash2, Loader2, Mail, MailOpen } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '../../components/ui/alert-dialog';
import { toast } from 'sonner';

const AdminMessages = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState(null);

  useEffect(() => {
    loadMessages();
  }, []);

  const loadMessages = async () => {
    try {
      const response = await adminApi.getMessages();
      setMessages(response.data);
    } catch (error) {
      toast.error('Erro ao carregar mensagens');
    } finally {
      setLoading(false);
    }
  };

  const handleMarkRead = async (id) => {
    try {
      await adminApi.markMessageRead(id);
      setMessages(prev => prev.map(m => m.id === id ? { ...m, read: true } : m));
      toast.success('Mensagem marcada como lida');
    } catch (error) {
      toast.error('Erro ao marcar mensagem');
    }
  };

  const handleDelete = async () => {
    try {
      await adminApi.deleteMessage(deleteId);
      setMessages(prev => prev.filter(m => m.id !== deleteId));
      toast.success('Mensagem eliminada');
      setDeleteId(null);
    } catch (error) {
      toast.error('Erro ao eliminar mensagem');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-[hsl(340,65%,47%)]" />
      </div>
    );
  }

  const unreadCount = messages.filter(m => !m.read).length;

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[hsl(25,40%,15%)]">Mensagens</h1>
        <p className="text-muted-foreground">
          {unreadCount > 0 ? `${unreadCount} mensagen${unreadCount > 1 ? 's' : ''} não lida${unreadCount > 1 ? 's' : ''}` : 'Todas as mensagens lidas'}
        </p>
      </div>

      <Card>
        <CardContent className="p-0">
          {messages.length > 0 ? (
            <div className="divide-y">
              {messages.map((message) => (
                <div key={message.id} className={`p-6 ${!message.read ? 'bg-blue-50' : ''}`}>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      {message.read ? (
                        <MailOpen className="w-5 h-5 text-muted-foreground mt-1" />
                      ) : (
                        <Mail className="w-5 h-5 text-blue-500 mt-1" />
                      )}
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold text-[hsl(25,40%,15%)]">{message.name}</span>
                          <span className="text-sm text-muted-foreground">&lt;{message.email}&gt;</span>
                        </div>
                        <p className="font-medium text-[hsl(25,40%,15%)] mb-2">{message.subject}</p>
                        <p className="text-muted-foreground whitespace-pre-wrap">{message.message}</p>
                        <p className="text-xs text-muted-foreground mt-3">
                          {new Date(message.created_at).toLocaleString('pt-PT')}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      {!message.read && (
                        <Button variant="outline" size="sm" onClick={() => handleMarkRead(message.id)}>
                          <Check className="w-4 h-4 mr-1" />
                          Marcar Lida
                        </Button>
                      )}
                      <Button variant="outline" size="icon" className="text-red-600" onClick={() => setDeleteId(message.id)}>
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-12 text-center">
              <Mail className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">Nenhuma mensagem recebida.</p>
            </div>
          )}
        </CardContent>
      </Card>

      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Eliminar Mensagem</AlertDialogTitle>
            <AlertDialogDescription>
              Tem a certeza que deseja eliminar esta mensagem?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-red-600 hover:bg-red-700">
              Eliminar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default AdminMessages;
