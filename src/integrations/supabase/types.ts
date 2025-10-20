export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      deliveries: {
        Row: {
          created_at: string | null
          delivery_fee: number | null
          delivery_time: string | null
          id: string
          order_id: string
          pickup_time: string | null
          rider_id: string | null
          status: string | null
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          delivery_fee?: number | null
          delivery_time?: string | null
          id?: string
          order_id: string
          pickup_time?: string | null
          rider_id?: string | null
          status?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          delivery_fee?: number | null
          delivery_time?: string | null
          id?: string
          order_id?: string
          pickup_time?: string | null
          rider_id?: string | null
          status?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "deliveries_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deliveries_rider_id_fkey"
            columns: ["rider_id"]
            isOneToOne: false
            referencedRelation: "rider_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      estate_residents: {
        Row: {
          apartment_number: string
          created_at: string | null
          estate_id: string
          id: string
          is_approved: boolean | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          apartment_number: string
          created_at?: string | null
          estate_id: string
          id?: string
          is_approved?: boolean | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          apartment_number?: string
          created_at?: string | null
          estate_id?: string
          id?: string
          is_approved?: boolean | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "estate_residents_estate_id_fkey"
            columns: ["estate_id"]
            isOneToOne: false
            referencedRelation: "estates"
            referencedColumns: ["id"]
          },
        ]
      }
      estates: {
        Row: {
          address: string
          county: string
          created_at: string
          id: string
          is_active: boolean | null
          is_approved: boolean | null
          location: string
          manager_email: string
          manager_id: string | null
          manager_name: string
          manager_phone: string
          name: string
          rejection_reason: string | null
          slug: string
          total_units: number
          updated_at: string
        }
        Insert: {
          address: string
          county: string
          created_at?: string
          id?: string
          is_active?: boolean | null
          is_approved?: boolean | null
          location: string
          manager_email: string
          manager_id?: string | null
          manager_name: string
          manager_phone: string
          name: string
          rejection_reason?: string | null
          slug: string
          total_units: number
          updated_at?: string
        }
        Update: {
          address?: string
          county?: string
          created_at?: string
          id?: string
          is_active?: boolean | null
          is_approved?: boolean | null
          location?: string
          manager_email?: string
          manager_id?: string | null
          manager_name?: string
          manager_phone?: string
          name?: string
          rejection_reason?: string | null
          slug?: string
          total_units?: number
          updated_at?: string
        }
        Relationships: []
      }
      order_items: {
        Row: {
          created_at: string | null
          id: string
          order_id: string
          price: number
          product_id: string | null
          product_name: string
          quantity: number
        }
        Insert: {
          created_at?: string | null
          id?: string
          order_id: string
          price: number
          product_id?: string | null
          product_name: string
          quantity: number
        }
        Update: {
          created_at?: string | null
          id?: string
          order_id?: string
          price?: number
          product_id?: string | null
          product_name?: string
          quantity?: number
        }
        Relationships: [
          {
            foreignKeyName: "order_items_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          created_at: string | null
          customer_id: string | null
          customer_notes: string | null
          delivery_address: string
          estate_id: string | null
          id: string
          status: string | null
          total_amount: number
          updated_at: string | null
          vendor_id: string | null
        }
        Insert: {
          created_at?: string | null
          customer_id?: string | null
          customer_notes?: string | null
          delivery_address: string
          estate_id?: string | null
          id?: string
          status?: string | null
          total_amount: number
          updated_at?: string | null
          vendor_id?: string | null
        }
        Update: {
          created_at?: string | null
          customer_id?: string | null
          customer_notes?: string | null
          delivery_address?: string
          estate_id?: string | null
          id?: string
          status?: string | null
          total_amount?: number
          updated_at?: string | null
          vendor_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "orders_estate_id_fkey"
            columns: ["estate_id"]
            isOneToOne: false
            referencedRelation: "estates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendor_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          category: string
          created_at: string | null
          description: string | null
          id: string
          image_url: string | null
          is_available: boolean | null
          name: string
          price: number
          updated_at: string | null
          vendor_id: string
        }
        Insert: {
          category: string
          created_at?: string | null
          description?: string | null
          id?: string
          image_url?: string | null
          is_available?: boolean | null
          name: string
          price: number
          updated_at?: string | null
          vendor_id: string
        }
        Update: {
          category?: string
          created_at?: string | null
          description?: string | null
          id?: string
          image_url?: string | null
          is_available?: boolean | null
          name?: string
          price?: number
          updated_at?: string | null
          vendor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "products_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendor_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      rider_profiles: {
        Row: {
          created_at: string
          email: string | null
          estate_id: string | null
          full_name: string
          id: string
          id_number: string
          is_active: boolean | null
          is_approved: boolean | null
          license_number: string | null
          phone: string
          rating: number | null
          rejection_reason: string | null
          total_deliveries: number | null
          updated_at: string
          user_id: string
          vehicle_registration: string | null
          vehicle_type: string
        }
        Insert: {
          created_at?: string
          email?: string | null
          estate_id?: string | null
          full_name: string
          id?: string
          id_number: string
          is_active?: boolean | null
          is_approved?: boolean | null
          license_number?: string | null
          phone: string
          rating?: number | null
          rejection_reason?: string | null
          total_deliveries?: number | null
          updated_at?: string
          user_id: string
          vehicle_registration?: string | null
          vehicle_type: string
        }
        Update: {
          created_at?: string
          email?: string | null
          estate_id?: string | null
          full_name?: string
          id?: string
          id_number?: string
          is_active?: boolean | null
          is_approved?: boolean | null
          license_number?: string | null
          phone?: string
          rating?: number | null
          rejection_reason?: string | null
          total_deliveries?: number | null
          updated_at?: string
          user_id?: string
          vehicle_registration?: string | null
          vehicle_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "rider_profiles_estate_id_fkey"
            columns: ["estate_id"]
            isOneToOne: false
            referencedRelation: "estates"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      vendor_profiles: {
        Row: {
          banner_url: string | null
          business_address: string
          business_description: string | null
          business_email: string | null
          business_name: string
          business_phone: string
          business_type: string
          created_at: string
          estate_id: string | null
          id: string
          is_active: boolean | null
          is_approved: boolean | null
          logo_url: string | null
          rating: number | null
          rejection_reason: string | null
          slug: string
          total_orders: number | null
          updated_at: string
          user_id: string
        }
        Insert: {
          banner_url?: string | null
          business_address: string
          business_description?: string | null
          business_email?: string | null
          business_name: string
          business_phone: string
          business_type: string
          created_at?: string
          estate_id?: string | null
          id?: string
          is_active?: boolean | null
          is_approved?: boolean | null
          logo_url?: string | null
          rating?: number | null
          rejection_reason?: string | null
          slug: string
          total_orders?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
          banner_url?: string | null
          business_address?: string
          business_description?: string | null
          business_email?: string | null
          business_name?: string
          business_phone?: string
          business_type?: string
          created_at?: string
          estate_id?: string | null
          id?: string
          is_active?: boolean | null
          is_approved?: boolean | null
          logo_url?: string | null
          rating?: number | null
          rejection_reason?: string | null
          slug?: string
          total_orders?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vendor_profiles_estate_id_fkey"
            columns: ["estate_id"]
            isOneToOne: false
            referencedRelation: "estates"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      approve_estate: {
        Args: { estate_id: string }
        Returns: undefined
      }
      approve_rider: {
        Args: { rider_profile_id: string }
        Returns: undefined
      }
      approve_vendor: {
        Args: { vendor_profile_id: string }
        Returns: undefined
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      reject_estate: {
        Args: { estate_id: string; reason: string }
        Returns: undefined
      }
      reject_rider: {
        Args: { reason: string; rider_profile_id: string }
        Returns: undefined
      }
      reject_vendor: {
        Args: { reason: string; vendor_profile_id: string }
        Returns: undefined
      }
    }
    Enums: {
      app_role: "customer" | "vendor" | "estate_manager" | "rider" | "admin"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["customer", "vendor", "estate_manager", "rider", "admin"],
    },
  },
} as const
