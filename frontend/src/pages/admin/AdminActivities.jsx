import React, { useState, useEffect } from 'react';
import { adminApi } from '../../services/api';
import { Plus, Pencil, Trash2, Loader2, Search } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Textarea } from '../../components/ui/textarea';
import { Label } from '../../components/ui/label';
import { Switch } from '../../components/ui/switch';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '../../components/ui/dialog';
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

const AdminActivities = () => {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingActivity, setEditingActivity] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    short_description: '',
    author: '',
    description: '',
    image: '',
    has_events: false,
    has_music: false,
    has_gallery: false,
    has_repertoire: false,
    has_portfolio: false,
    has_by_year: false,
    has_gallery_by_year: false,
    is_virtual_museum: false,
    order: 0,
  });

  useEffect(() => {
    loadActivities();
  }, []);

  const loadActivities = async () => {
    try {
      const response = await adminApi.getActivities();
      setActivities(response.data);
    } catch (error) {
      toast.error('Erro ao carregar atividades');
    } finally {
      setLoading(false);
    }
  };

  const generateSlug = (name) => {
    return name
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  };

  const handleNameChange = (e) => {
    const name = e.target.value;
    setFormData(prev => ({
      ...prev,
      name,
      slug: prev.slug || generateSlug(name)
    }));
  };

  const openCreateDialog = () => {
    setEditingActivity(null);
    setFormData({
      name: '',
      slug: '',
      short_description: '',
      author: '',
      description: '',
      image: '',
      has_events: false,
      has_music: false,
      has_gallery: false,
      has_repertoire: false,
      has_portfolio: false,
      has_by_year: false,
      has_gallery_by_year: false,
      is_virtual_museum: false,
      order: activities.length + 1,
    });
    setIsDialogOpen(true);
  };

  const openEditDialog = (activity) => {
    setEditingActivity(activity);
    setFormData({
      name: activity.name,
      slug: activity.slug,
      short_description: activity.short_description || '',
      author: activity.author || '',
      description: activity.description || '',
      image: activity.image || '',
      has_events: activity.has_events || false,
      has_music: activity.has_music || false,
      has_gallery: activity.has_gallery || false,
      has_repertoire: activity.has_repertoire || false,
      has_portfolio: activity.has_portfolio || false,
      has_by_year: activity.has_by_year || false,
      has_gallery_by_year: activity.has_gallery_by_year || false,
      is_virtual_museum: activity.is_virtual_museum || false,
      order: activity.order || 0,
    });
    setIsDialogOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      if (editingActivity) {
        await adminApi.updateActivity(editingActivity.id, formData);
        toast.success('Atividade atualizada com sucesso');
      } else {
        await adminApi.createActivity(formData);
        toast.success('Atividade criada com sucesso');
      }
      setIsDialogOpen(false);
      loadActivities();
    } catch (error) {
      toast.error('Erro ao guardar atividade');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    try {
      await adminApi.deleteActivity(deleteId);
      toast.success('Atividade eliminada com sucesso');
      setDeleteId(null);
      loadActivities();
    } catch (error) {
      toast.error('Erro ao eliminar atividade');
    }
  };

  const filteredActivities = activities.filter(a =>
    a.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-[hsl(340,65%,47%)]" />
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-[hsl(25,40%,15%)]">Atividades</h1>
          <p className="text-muted-foreground">Gerir as atividades da associação</p>
        </div>
        <Button onClick={openCreateDialog} className="bg-[hsl(340,65%,47%)] hover:bg-[hsl(340,65%,40%)]">
          <Plus className="w-4 h-4 mr-2" />
          Nova Atividade
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Pesquisar atividades..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredActivities.map((activity) => (
              <div key={activity.id} className="flex items-center gap-4 p-4 bg-[hsl(40,30%,98%)] rounded-lg">
                <img
                  src={activity.image}
                  alt={activity.name}
                  className="w-16 h-16 rounded-lg object-cover"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-[hsl(25,40%,15%)] truncate">{activity.name}</h3>
                  <p className="text-sm text-muted-foreground truncate">{activity.slug}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="icon" onClick={() => openEditDialog(activity)}>
                    <Pencil className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="icon" className="text-red-600" onClick={() => setDeleteId(activity.id)}>
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Create/Edit Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingActivity ? 'Editar Atividade' : 'Nova Atividade'}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nome *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={handleNameChange}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="slug">Slug *</Label>
                <Input
                  id="slug"
                  value={formData.slug}
                  onChange={(e) => setFormData(prev => ({ ...prev, slug: e.target.value }))}
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="image">URL da Imagem *</Label>
              <Input
                id="image"
                value={formData.image}
                onChange={(e) => setFormData(prev => ({ ...prev, image: e.target.value }))}
                placeholder="https://..."
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="short_description">Citação</Label>
              <Input
                id="short_description"
                value={formData.short_description}
                onChange={(e) => setFormData(prev => ({ ...prev, short_description: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="author">Autor da Citação</Label>
              <Input
                id="author"
                value={formData.author}
                onChange={(e) => setFormData(prev => ({ ...prev, author: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Descrição *</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                rows={4}
                required
              />
            </div>
            <div className="space-y-2">
              <Label>Funcionalidades</Label>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { key: 'has_events', label: 'Eventos' },
                  { key: 'has_music', label: 'Músicas' },
                  { key: 'has_gallery', label: 'Galeria' },
                  { key: 'has_repertoire', label: 'Reportório' },
                  { key: 'has_portfolio', label: 'Portefólio' },
                  { key: 'has_by_year', label: 'Por Ano (Marchas)' },
                  { key: 'has_gallery_by_year', label: 'Galeria por Ano' },
                  { key: 'is_virtual_museum', label: 'Museu Virtual' },
                ].map((feature) => (
                  <div key={feature.key} className="flex items-center gap-2">
                    <Switch
                      checked={formData[feature.key]}
                      onCheckedChange={(checked) => setFormData(prev => ({ ...prev, [feature.key]: checked }))}
                    />
                    <Label>{feature.label}</Label>
                  </div>
                ))}
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                Cancelar
              </Button>
              <Button type="submit" disabled={saving} className="bg-[hsl(340,65%,47%)] hover:bg-[hsl(340,65%,40%)]">
                {saving && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                {editingActivity ? 'Guardar' : 'Criar'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Eliminar Atividade</AlertDialogTitle>
            <AlertDialogDescription>
              Tem a certeza que deseja eliminar esta atividade? Esta ação não pode ser desfeita.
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

export default AdminActivities;
