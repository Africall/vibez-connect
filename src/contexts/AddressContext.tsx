import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Address } from '@/types/database';
import { toast } from 'sonner';

interface AddressContextType {
  addresses: Address[];
  selectedAddress: Address | null;
  loading: boolean;
  addAddress: (address: Omit<Address, 'id' | 'user_id' | 'created_at' | 'updated_at'>) => Promise<void>;
  updateAddress: (id: string, address: Partial<Address>) => Promise<void>;
  deleteAddress: (id: string) => Promise<void>;
  setSelectedAddress: (address: Address | null) => void;
  setDefaultAddress: (id: string) => Promise<void>;
  validateAddress: (address: Partial<Address>) => { isValid: boolean; errors: string[] };
}

const AddressContext = createContext<AddressContextType | undefined>(undefined);

export const useAddress = () => {
  const context = useContext(AddressContext);
  if (!context) {
    throw new Error('useAddress must be used within an AddressProvider');
  }
  return context;
};

interface AddressProviderProps {
  children: ReactNode;
}

export const AddressProvider: React.FC<AddressProviderProps> = ({ children }) => {
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [selectedAddress, setSelectedAddress] = useState<Address | null>(null);
  const [loading, setLoading] = useState(false);

  // Mock data for development - replace with actual API calls
  const mockAddresses: Address[] = [
    {
      id: '1',
      user_id: 'user1',
      label: 'Home',
      estate_name: 'Riara Heights',
      phase_block: 'Phase 2',
      house_number: 'B204',
      street_address: 'Riara Road',
      city: 'Nairobi',
      county: 'Nairobi',
      postal_code: '00100',
      latitude: -1.2921,
      longitude: 36.8219,
      is_default: true,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    {
      id: '2',
      user_id: 'user1',
      label: 'Office',
      estate_name: 'Westlands',
      phase_block: 'Building A',
      house_number: 'Suite 501',
      street_address: 'Woodvale Grove',
      city: 'Nairobi',
      county: 'Nairobi',
      postal_code: '00800',
      latitude: -1.2630,
      longitude: 36.8065,
      is_default: false,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
  ];

  useEffect(() => {
    // Load addresses from localStorage or API
    const loadAddresses = () => {
      const saved = localStorage.getItem('user_addresses');
      if (saved) {
        const parsedAddresses = JSON.parse(saved);
        setAddresses(parsedAddresses);
        const defaultAddr = parsedAddresses.find((addr: Address) => addr.is_default);
        if (defaultAddr) setSelectedAddress(defaultAddr);
      } else {
        // Use mock data for development
        setAddresses(mockAddresses);
        setSelectedAddress(mockAddresses[0]);
        localStorage.setItem('user_addresses', JSON.stringify(mockAddresses));
      }
    };

    loadAddresses();
  }, []);

  const validateAddress = (address: Partial<Address>) => {
    const errors: string[] = [];

    if (!address.label?.trim()) errors.push('Label is required');
    if (!address.estate_name?.trim()) errors.push('Estate name is required');
    if (!address.city?.trim()) errors.push('City is required');

    // Basic validation for Kenyan addresses
    if (address.postal_code && !/^\d{5}$/.test(address.postal_code)) {
      errors.push('Postal code must be 5 digits');
    }

    return { isValid: errors.length === 0, errors };
  };

  const addAddress = async (addressData: Omit<Address, 'id' | 'user_id' | 'created_at' | 'updated_at'>) => {
    const validation = validateAddress(addressData);
    if (!validation.isValid) {
      toast.error(`Invalid address: ${validation.errors.join(', ')}`);
      return;
    }

    setLoading(true);
    try {
      const newAddress: Address = {
        ...addressData,
        id: Date.now().toString(),
        user_id: 'user1', // Replace with actual user ID
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      const updatedAddresses = [...addresses, newAddress];
      setAddresses(updatedAddresses);
      localStorage.setItem('user_addresses', JSON.stringify(updatedAddresses));

      // If this is the first address or marked as default, select it
      if (updatedAddresses.length === 1 || newAddress.is_default) {
        setSelectedAddress(newAddress);
      }

      toast.success('Address added successfully');
    } catch (error) {
      toast.error('Failed to add address');
      console.error('Error adding address:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateAddress = async (id: string, addressData: Partial<Address>) => {
    const validation = validateAddress(addressData);
    if (!validation.isValid) {
      toast.error(`Invalid address: ${validation.errors.join(', ')}`);
      return;
    }

    setLoading(true);
    try {
      const updatedAddresses = addresses.map(addr =>
        addr.id === id
          ? { ...addr, ...addressData, updated_at: new Date().toISOString() }
          : addr
      );

      setAddresses(updatedAddresses);
      localStorage.setItem('user_addresses', JSON.stringify(updatedAddresses));

      // Update selected address if it was modified
      if (selectedAddress?.id === id) {
        const updated = updatedAddresses.find(addr => addr.id === id);
        if (updated) setSelectedAddress(updated);
      }

      toast.success('Address updated successfully');
    } catch (error) {
      toast.error('Failed to update address');
      console.error('Error updating address:', error);
    } finally {
      setLoading(false);
    }
  };

  const deleteAddress = async (id: string) => {
    try {
      const updatedAddresses = addresses.filter(addr => addr.id !== id);
      setAddresses(updatedAddresses);
      localStorage.setItem('user_addresses', JSON.stringify(updatedAddresses));

      // If deleted address was selected, select another default or first available
      if (selectedAddress?.id === id) {
        const defaultAddr = updatedAddresses.find(addr => addr.is_default);
        setSelectedAddress(defaultAddr || updatedAddresses[0] || null);
      }

      toast.success('Address deleted successfully');
    } catch (error) {
      toast.error('Failed to delete address');
      console.error('Error deleting address:', error);
    }
  };

  const setDefaultAddress = async (id: string) => {
    try {
      const updatedAddresses = addresses.map(addr => ({
        ...addr,
        is_default: addr.id === id,
        updated_at: addr.id === id ? new Date().toISOString() : addr.updated_at,
      }));

      setAddresses(updatedAddresses);
      localStorage.setItem('user_addresses', JSON.stringify(updatedAddresses));

      const newDefault = updatedAddresses.find(addr => addr.id === id);
      if (newDefault) setSelectedAddress(newDefault);

      toast.success('Default address updated');
    } catch (error) {
      toast.error('Failed to set default address');
      console.error('Error setting default address:', error);
    }
  };

  const value: AddressContextType = {
    addresses,
    selectedAddress,
    loading,
    addAddress,
    updateAddress,
    deleteAddress,
    setSelectedAddress,
    setDefaultAddress,
    validateAddress,
  };

  return (
    <AddressContext.Provider value={value}>
      {children}
    </AddressContext.Provider>
  );
};
