import { supabase } from '../lib/supabase';
import { User, Shipment } from '../types';

export const supabaseService = {
  // Users
  async getUsers(): Promise<User[] | null> {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Supabase error fetching users:', error.message, error.details);
        return null;
      }
      return data as User[];
    } catch (err) {
      console.error('Unexpected error fetching users:', err);
      return null;
    }
  },

  async createUser(user: Omit<User, 'id' | 'created_at'>): Promise<{ data: User | null; error: string | null }> {
    try {
      // Ensure we only send the necessary fields and they are properly formatted
      const cleanUser = {
        name: user.name,
        email: user.email,
        role: user.role,
        status: user.status,
        initials: user.initials
      };

      const { data, error } = await supabase
        .from('users')
        .insert([cleanUser])
        .select()
        .single();

      if (error) {
        console.error('Supabase error creating user:', error.message, error.details);
        return { data: null, error: error.message };
      }
      return { data: data as User, error: null };
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Erro inesperado';
      console.error('Unexpected error creating user:', err);
      return { data: null, error: msg };
    }
  },

  async updateUser(id: string, updates: Partial<User>): Promise<{ data: User | null; error: string | null }> {
    try {
      // Remove fields that shouldn't be updated directly or might cause type issues
      const { id: _id, created_at: _ca, ...cleanUpdates } = updates as any;
      
      // Try to update first
      const { data, error } = await supabase
        .from('users')
        .update(cleanUpdates)
        .eq('id', id)
        .select()
        .single();

      if (error) {
        // If not found, it might be a mock user. We could try to insert it, 
        // but for now let's just return the error so the UI can handle fallback.
        console.error('Supabase error updating user:', error.message, error.details);
        return { data: null, error: error.message };
      }
      return { data: data as User, error: null };
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Erro inesperado';
      console.error('Unexpected error updating user:', err);
      return { data: null, error: msg };
    }
  },

  async deleteUser(id: string): Promise<{ success: boolean; error: string | null }> {
    try {
      const { error } = await supabase
        .from('users')
        .delete()
        .eq('id', id);

      if (error) {
        console.error('Supabase error deleting user:', error.message, error.details);
        return { success: false, error: error.message };
      }
      return { success: true, error: null };
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Erro inesperado';
      console.error('Unexpected error deleting user:', err);
      return { success: false, error: msg };
    }
  },

  // Shipments
  async getShipments(): Promise<Shipment[]> {
    const { data, error } = await supabase
      .from('shipments')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching shipments:', error);
      return [];
    }
    return data as Shipment[];
  },

  async createShipment(shipment: Shipment): Promise<Shipment | null> {
    const { data, error } = await supabase
      .from('shipments')
      .insert([shipment])
      .select()
      .single();

    if (error) {
      console.error('Error creating shipment:', error);
      return null;
    }
    return data as Shipment;
  }
};
