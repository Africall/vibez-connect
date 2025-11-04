import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowLeft, Search, Filter } from 'lucide-react';
import { SUBCATEGORY_OPTIONS } from '@/pages/vendor/CategoryManagement';

interface Vendor {
  id: string;
  business_name: string;
  description: string;
  operational_category: string;
  vendor_categories: Array<{
    name: string;
    vendor_subcategories: Array<{
      name: string;
    }>;
  }>;
  vendor_products: Array<{
    id: string;
    name: string;
    price: number;
    description: string;
  }>;
}

export default function CategoryPage() {
  const { category } = useParams<{ category: string }>();
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('all');

  const categoryName = category?.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  const subcategories = SUBCATEGORY_OPTIONS[categoryName || ''] || [];

  useEffect(() => {
    if (categoryName) {
      fetchVendors();
    }
  }, [categoryName]);

  const fetchVendors = async () => {
    try {
      setLoading(true);

      // First get vendors that have this category
      const { data: vendorCategories, error: catError } = await supabase
        .from('vendor_categories')
        .select(`
          vendor_id,
          name,
          vendor_profiles!inner (
            id,
            business_name,
            description,
            operational_category
          )
        `)
        .eq('name', categoryName);

      if (catError) throw catError;

      if (!vendorCategories || vendorCategories.length === 0) {
        setVendors([]);
        return;
      }

      const vendorIds = vendorCategories.map(vc => vc.vendor_id);

      // Get detailed vendor information
      const { data: vendorsData, error: vendorsError } = await supabase
        .from('vendor_profiles')
        .select(`
          id,
          business_name,
          description,
          operational_category,
          vendor_categories (
            name,
            vendor_subcategories (
              name
            )
          ),
          vendor_products (
            id,
            name,
            price,
            description
          )
        `)
        .in('id', vendorIds);

      if (vendorsError) throw vendorsError;

      setVendors(vendorsData || []);
    } catch (error) {
      console.error('Error fetching vendors:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredVendors = vendors.filter(vendor => {
    const matchesSearch = vendor.business_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         vendor.description?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesSubcategory = selectedSubcategory === 'all' ||
      vendor.vendor_categories.some(cat =>
        cat.vendor_subcategories.some(sub => sub.name === selectedSubcategory)
      );

    return matchesSearch && matchesSubcategory;
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">Loading vendors...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link to="/" className="inline-flex items-center text-muted-foreground hover:text-primary mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Link>

          <h1 className="text-4xl font-bold mb-2">{categoryName}</h1>
          <p className="text-xl text-muted-foreground">
            Discover {filteredVendors.length} vendor{filteredVendors.length !== 1 ? 's' : ''} in this category
          </p>
        </div>

        {/* Filters */}
        <div className="mb-8 flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search vendors..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          {subcategories.length > 0 && (
            <Select value={selectedSubcategory} onValueChange={setSelectedSubcategory}>
              <SelectTrigger className="w-full sm:w-64">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Filter by subcategory" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Subcategories</SelectItem>
                {subcategories.map((sub) => (
                  <SelectItem key={sub} value={sub}>
                    {sub}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        </div>

        {/* Vendors Grid */}
        {filteredVendors.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">
              No vendors found in this category.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredVendors.map((vendor) => (
              <Card key={vendor.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-xl">{vendor.business_name}</CardTitle>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary">{vendor.operational_category}</Badge>
                    {vendor.vendor_categories.map((cat, index) => (
                      <Badge key={index} variant="outline">{cat.name}</Badge>
                    ))}
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">{vendor.description}</p>

                  {/* Subcategories */}
                  {vendor.vendor_categories.some(cat => cat.vendor_subcategories.length > 0) && (
                    <div>
                      <p className="text-sm font-medium mb-2">Specialties:</p>
                      <div className="flex flex-wrap gap-1">
                        {vendor.vendor_categories.flatMap(cat =>
                          cat.vendor_subcategories.map((sub, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {sub.name}
                            </Badge>
                          ))
                        )}
                      </div>
                    </div>
                  )}

                  {/* Sample Products */}
                  {vendor.vendor_products.length > 0 && (
                    <div>
                      <p className="text-sm font-medium mb-2">Popular Items:</p>
                      <div className="space-y-1">
                        {vendor.vendor_products.slice(0, 2).map((product) => (
                          <div key={product.id} className="text-sm text-muted-foreground">
                            {product.name} - KES {product.price}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <Button className="w-full" asChild>
                    <Link to={`/vendor/${vendor.id}`}>
                      View Vendor
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
