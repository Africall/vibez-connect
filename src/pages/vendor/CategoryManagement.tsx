import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Plus, Edit, Trash2, GripVertical, Layers, FolderTree } from 'lucide-react';
import { toast } from 'sonner';
import { VendorCategory, VendorSubcategory } from '@/types/database';

interface CategoryManagementProps {
  vendorId: string;
}

const MAIN_CATEGORIES = [
  'Food & Drinks',
  'Health & Wellness',
  'Beauty & Spa',
  'Auto Services',
  'Liquor Store',
  'Home Services',
  'Repairs',
  'Fashion & Clothing',
  'Groceries',
];

// Common subcategories for each main category
const SUBCATEGORY_OPTIONS: { [key: string]: string[] } = {
  'Food & Drinks': [
    'Main Dishes',
    'Salads',
    'Appetizers',
    'Desserts',
    'Beverages',
    'Breakfast',
    'Fast Food',
    'Traditional Food',
    'Street Food',
    'Bakery & Pastries',
  ],
  'Health & Wellness': [
    'Pharmacy',
    'Medical Supplies',
    'Vitamins & Supplements',
    'First Aid',
    'Health Devices',
  ],
  'Beauty & Spa': [
    'Hair Services',
    'Nails',
    'Makeup',
    'Massage',
    'Facial Treatments',
    'Spa Packages',
  ],
  'Auto Services': [
    'Car Wash',
    'Car Detailing',
    'Oil Change',
    'Tire Services',
    'Car Repairs',
  ],
  'Liquor Store': [
    'Beer',
    'Wine',
    'Spirits',
    'Mixers',
  ],
  'Home Services': [
    'House Cleaning',
    'Laundry',
    'Carpet Cleaning',
    'Airbnb Cleaning',
    'Pest Control',
  ],
  'Repairs': [
    'Phone Repairs',
    'Computer Repairs',
    'Appliance Repairs',
    'Plumbing',
    'Electrical',
  ],
  'Fashion & Clothing': [
    'Men\'s Clothing',
    'Women\'s Clothing',
    'Kids Clothing',
    'Shoes',
    'Accessories',
  ],
  'Groceries': [
    'Fresh Produce',
    'Dairy Products',
    'Meat & Poultry',
    'Packaged Foods',
    'Beverages',
  ],
};

export default function CategoryManagement({ vendorId }: CategoryManagementProps) {
  const [categories, setCategories] = useState<VendorCategory[]>([]);
  const [subcategories, setSubcategories] = useState<VendorSubcategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [categoryDialogOpen, setCategoryDialogOpen] = useState(false);
  const [subcategoryDialogOpen, setSubcategoryDialogOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<VendorCategory | null>(null);
  const [editingSubcategory, setEditingSubcategory] = useState<VendorSubcategory | null>(null);
  const [selectedCategoryForSub, setSelectedCategoryForSub] = useState<string | null>(null);

  const [categoryForm, setCategoryForm] = useState({
    name: '',
  });

  const [subcategoryForm, setSubcategoryForm] = useState({
    name: '',
    isCustom: false,
  });
  
  const [selectedParentCategory, setSelectedParentCategory] = useState<string>('');

  useEffect(() => {
    if (vendorId) {
      fetchCategoriesAndSubcategories();
    }
  }, [vendorId]);

  const fetchCategoriesAndSubcategories = async () => {
    try {
      setLoading(true);

      const { data: categoriesData, error: categoriesError } = await supabase
        .from('vendor_categories')
        .select('*')
        .eq('vendor_id', vendorId)
        .order('display_order', { ascending: true });

      if (categoriesError) throw categoriesError;

      const { data: subcategoriesData, error: subcategoriesError } = await supabase
        .from('vendor_subcategories')
        .select('*')
        .eq('vendor_id', vendorId)
        .order('display_order', { ascending: true });

      if (subcategoriesError) throw subcategoriesError;

      setCategories(categoriesData || []);
      setSubcategories(subcategoriesData || []);
    } catch (error: any) {
      console.error('Error fetching categories:', error);
      toast.error('Failed to load categories');
    } finally {
      setLoading(false);
    }
  };

  const generateSlug = (name: string) => {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
  };

  const handleCategorySubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const slug = generateSlug(categoryForm.name);
      const displayOrder = editingCategory?.display_order ?? categories.length + 1;

      const categoryData = {
        vendor_id: vendorId,
        name: categoryForm.name,
        slug,
        description: null,
        icon: null,
        display_order: displayOrder,
        is_active: true,
      };

      if (editingCategory) {
        const { error } = await supabase
          .from('vendor_categories')
          .update(categoryData)
          .eq('id', editingCategory.id);

        if (error) throw error;
        toast.success('Category updated successfully');
      } else {
        const { error } = await supabase
          .from('vendor_categories')
          .insert([categoryData]);

        if (error) throw error;
        toast.success('Category created successfully');
      }

      setCategoryDialogOpen(false);
      resetCategoryForm();
      fetchCategoriesAndSubcategories();
    } catch (error: any) {
      toast.error('Failed to save category', {
        description: error.message,
      });
    }
  };

  const handleSubcategorySubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedCategoryForSub) {
      toast.error('Please select a category');
      return;
    }

    try {
      const slug = generateSlug(subcategoryForm.name);
      const categorySubcategories = subcategories.filter(s => s.category_id === selectedCategoryForSub);
      const displayOrder = editingSubcategory?.display_order ?? categorySubcategories.length + 1;

      const subcategoryData = {
        vendor_id: vendorId,
        category_id: selectedCategoryForSub,
        name: subcategoryForm.name,
        slug,
        description: null,
        display_order: displayOrder,
        is_active: true,
      };

      if (editingSubcategory) {
        const { error } = await supabase
          .from('vendor_subcategories')
          .update(subcategoryData)
          .eq('id', editingSubcategory.id);

        if (error) throw error;
        toast.success('Subcategory updated successfully');
      } else {
        const { error } = await supabase
          .from('vendor_subcategories')
          .insert([subcategoryData]);

        if (error) throw error;
        toast.success('Subcategory created successfully');
      }

      setSubcategoryDialogOpen(false);
      resetSubcategoryForm();
      fetchCategoriesAndSubcategories();
    } catch (error: any) {
      toast.error('Failed to save subcategory', {
        description: error.message,
      });
    }
  };

  const toggleCategoryStatus = async (category: VendorCategory) => {
    try {
      const { error } = await supabase
        .from('vendor_categories')
        .update({ is_active: !category.is_active })
        .eq('id', category.id);

      if (error) throw error;
      toast.success(`Category ${!category.is_active ? 'activated' : 'deactivated'}`);
      fetchCategoriesAndSubcategories();
    } catch (error: any) {
      toast.error('Failed to update category');
    }
  };

  const deleteCategory = async (id: string) => {
    if (!confirm('Are you sure? This will also delete all products in this category.')) return;

    try {
      const { error } = await supabase
        .from('vendor_categories')
        .delete()
        .eq('id', id);

      if (error) throw error;
      toast.success('Category deleted');
      fetchCategoriesAndSubcategories();
    } catch (error: any) {
      toast.error('Failed to delete category');
    }
  };

  const deleteSubcategory = async (id: string) => {
    if (!confirm('Are you sure you want to delete this subcategory?')) return;

    try {
      const { error } = await supabase
        .from('vendor_subcategories')
        .delete()
        .eq('id', id);

      if (error) throw error;
      toast.success('Subcategory deleted');
      fetchCategoriesAndSubcategories();
    } catch (error: any) {
      toast.error('Failed to delete subcategory');
    }
  };

  const openEditCategoryDialog = (category: VendorCategory) => {
    setEditingCategory(category);
    setCategoryForm({
      name: category.name,
    });
    setCategoryDialogOpen(true);
  };

  const openEditSubcategoryDialog = (subcategory: VendorSubcategory) => {
    setEditingSubcategory(subcategory);
    setSelectedCategoryForSub(subcategory.category_id);
    setSubcategoryForm({
      name: subcategory.name,
      isCustom: false,
    });
    setSubcategoryDialogOpen(true);
  };

  const openAddSubcategoryDialog = (categoryId: string) => {
    setSelectedCategoryForSub(categoryId);
    setSubcategoryDialogOpen(true);
  };

  const resetCategoryForm = () => {
    setEditingCategory(null);
    setCategoryForm({ name: '' });
  };

  const resetSubcategoryForm = () => {
    setEditingSubcategory(null);
    setSelectedCategoryForSub(null);
    setSelectedParentCategory('');
    setSubcategoryForm({ name: '', isCustom: false });
  };
  
  const getSubcategoryOptions = () => {
    if (!selectedParentCategory) return [];
    return SUBCATEGORY_OPTIONS[selectedParentCategory] || [];
  };

  if (loading) {
    return <div className="text-center py-8">Loading categories...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Layers className="h-6 w-6" />
            Category Management
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Set up your product categories before adding products
          </p>
        </div>
        <Button onClick={() => setCategoryDialogOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Add Category
        </Button>
      </div>

      {categories.length === 0 ? (
        <Card>
          <CardContent className="text-center py-12">
            <Layers className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No Categories Yet</h3>
            <p className="text-muted-foreground mb-4">
              Create your first product category to organize your offerings.
              <br />
              Select from categories like "Food & Drinks", "Beauty & Spa", etc.
            </p>
            <Button onClick={() => setCategoryDialogOpen(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Create Your First Category
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {categories.map((category) => {
            const categorySubs = subcategories.filter(s => s.category_id === category.id);
            return (
              <Card key={category.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <GripVertical className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <CardTitle className="text-lg flex items-center gap-2">
                          {category.name}
                          <Badge variant={category.is_active ? 'default' : 'secondary'}>
                            {category.is_active ? 'Active' : 'Inactive'}
                          </Badge>
                        </CardTitle>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => openAddSubcategoryDialog(category.id)}
                      >
                        <FolderTree className="h-4 w-4 mr-1" />
                        Add Subcategory
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => openEditCategoryDialog(category)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => toggleCategoryStatus(category)}
                      >
                        {category.is_active ? 'Disable' : 'Enable'}
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => deleteCategory(category.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                {categorySubs.length > 0 && (
                  <CardContent>
                    <p className="text-sm font-medium mb-2">Subcategories:</p>
                    <div className="flex flex-wrap gap-2">
                      {categorySubs.map((sub) => (
                        <Badge
                          key={sub.id}
                          variant="outline"
                          className="flex items-center gap-2 py-1 px-3"
                        >
                          {sub.name}
                          <button
                            onClick={() => openEditSubcategoryDialog(sub)}
                            className="hover:text-primary"
                          >
                            <Edit className="h-3 w-3" />
                          </button>
                          <button
                            onClick={() => deleteSubcategory(sub.id)}
                            className="hover:text-destructive"
                          >
                            <Trash2 className="h-3 w-3" />
                          </button>
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                )}
              </Card>
            );
          })}
        </div>
      )}

      {/* Category Dialog */}
      <Dialog open={categoryDialogOpen} onOpenChange={(open) => {
        setCategoryDialogOpen(open);
        if (!open) resetCategoryForm();
      }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingCategory ? 'Edit Category' : 'Add New Category'}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleCategorySubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="cat-name">Category *</Label>
              <select
                id="cat-name"
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                value={categoryForm.name}
                onChange={(e) => setCategoryForm({ ...categoryForm, name: e.target.value })}
                required
              >
                <option value="">Select category</option>
                {MAIN_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              <p className="text-xs text-muted-foreground">
                Select the main business category for your products
              </p>
            </div>
            <Button type="submit" className="w-full">
              {editingCategory ? 'Update Category' : 'Create Category'}
            </Button>
          </form>
        </DialogContent>
      </Dialog>

      {/* Subcategory Dialog */}
      <Dialog open={subcategoryDialogOpen} onOpenChange={(open) => {
        setSubcategoryDialogOpen(open);
        if (!open) resetSubcategoryForm();
      }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingSubcategory ? 'Edit Subcategory' : 'Add New Subcategory'}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubcategorySubmit} className="space-y-4">
            {!editingSubcategory && (
              <div className="space-y-2">
                <Label htmlFor="sub-category">Parent Category *</Label>
                <select
                  id="sub-category"
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  value={selectedCategoryForSub || ''}
                  onChange={(e) => {
                    setSelectedCategoryForSub(e.target.value);
                    const selectedCat = categories.find(c => c.id === e.target.value);
                    setSelectedParentCategory(selectedCat?.name || '');
                    setSubcategoryForm({ name: '', isCustom: false });
                  }}
                  required
                >
                  <option value="">Select parent category</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>
            )}
            
            {selectedCategoryForSub && (
              <div className="space-y-2">
                <Label htmlFor="sub-name">Subcategory *</Label>
                
                {!subcategoryForm.isCustom ? (
                  <div className="space-y-2">
                    <select
                      id="sub-name"
                      className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                      value={subcategoryForm.name}
                      onChange={(e) => {
                        if (e.target.value === 'custom') {
                          setSubcategoryForm({ name: '', isCustom: true });
                        } else {
                          setSubcategoryForm({ name: e.target.value, isCustom: false });
                        }
                      }}
                      required
                    >
                      <option value="">Select subcategory</option>
                      {getSubcategoryOptions().map((sub) => (
                        <option key={sub} value={sub}>
                          {sub}
                        </option>
                      ))}
                      <option value="custom">✏️ Type Custom Subcategory</option>
                    </select>
                    <p className="text-xs text-muted-foreground">
                      Select from common options or choose "Type Custom" to add your own
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <Input
                      id="sub-name-custom"
                      value={subcategoryForm.name}
                      onChange={(e) => setSubcategoryForm({ ...subcategoryForm, name: e.target.value })}
                      placeholder="e.g., Main Dishes, Salads, Pastries"
                      required
                      autoFocus
                    />
                    <div className="flex items-center justify-between">
                      <p className="text-xs text-muted-foreground">
                        Type your custom subcategory name
                      </p>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => setSubcategoryForm({ name: '', isCustom: false })}
                      >
                        Back to dropdown
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            )}
            <Button type="submit" className="w-full">
              {editingSubcategory ? 'Update Subcategory' : 'Create Subcategory'}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
