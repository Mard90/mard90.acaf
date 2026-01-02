import React, { useState, useEffect } from 'react';
import { adminApi } from '../../services/api';
import { Loader2, Save } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Textarea } from '../../components/ui/textarea';
import { Label } from '../../components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { toast } from 'sonner';
import { publicApi } from '../../services/api';

const AdminConfig = () => {
  const [config, setConfig] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadConfig();
  }, []);

  const loadConfig = async () => {
    try {
      const response = await publicApi.getConfig();
      setConfig(response.data);
    } catch (error) {
      toast.error('Erro ao carregar configurações');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (key, value) => {
    setSaving(true);
    try {
      await adminApi.updateConfig(key, value);
      toast.success('Configuração guardada');
    } catch (error) {
      toast.error('Erro ao guardar configuração');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-[hsl(340,65%,47%)]" />
      </div>
    );
  }

  const configFields = [
    { key: 'name', label: 'Nome Curto', type: 'text' },
    { key: 'fullName', label: 'Nome Completo', type: 'text' },
    { key: 'description', label: 'Descrição', type: 'textarea' },
    { key: 'address', label: 'Morada', type: 'text' },
    { key: 'email', label: 'Email', type: 'email' },
    { key: 'whatsappNumbers', label: 'Números WhatsApp (separados por vírgula)', type: 'text' },
    { key: 'facebookUrl', label: 'URL Facebook', type: 'url' },
    { key: 'instagramUrl', label: 'URL Instagram', type: 'url' },
    { key: 'lat', label: 'Latitude', type: 'text' },
    { key: 'lng', label: 'Longitude', type: 'text' },
  ];

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[hsl(25,40%,15%)]">Configurações</h1>
        <p className="text-muted-foreground">Gerir as configurações do website</p>
      </div>

      <div className="space-y-6">
        {configFields.map((field) => (
          <Card key={field.key}>
            <CardHeader>
              <CardTitle className="text-lg">{field.label}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4">
                {field.type === 'textarea' ? (
                  <Textarea
                    value={config[field.key] || ''}
                    onChange={(e) => setConfig(prev => ({ ...prev, [field.key]: e.target.value }))}
                    rows={3}
                    className="flex-1"
                  />
                ) : (
                  <Input
                    type={field.type}
                    value={config[field.key] || ''}
                    onChange={(e) => setConfig(prev => ({ ...prev, [field.key]: e.target.value }))}
                    className="flex-1"
                  />
                )}
                <Button
                  onClick={() => handleSave(field.key, config[field.key])}
                  disabled={saving}
                  className="bg-[hsl(340,65%,47%)] hover:bg-[hsl(340,65%,40%)] shrink-0"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Guardar
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default AdminConfig;
