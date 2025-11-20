export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      visitors: {
        Row: {
          id: string
          name: string
          email: string
          phone: string
          purpose: string
          host: string
          host_department: string
          photo: string
          check_in: string
          check_out: string | null
          status: string
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          email: string
          phone: string
          purpose: string
          host: string
          host_department: string
          photo: string
          check_in?: string
          check_out?: string | null
          status?: string
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          email?: string
          phone?: string
          purpose?: string
          host?: string
          host_department?: string
          photo?: string
          check_in?: string
          check_out?: string | null
          status?: string
          created_at?: string
        }
      }
      profiles: {
        Row: {
          id: string
          full_name: string
          department: string
          role: string
          created_at: string
        }
        Insert: {
          id: string
          full_name: string
          department: string
          role: string
          created_at?: string
        }
        Update: {
          id?: string
          full_name?: string
          department?: string
          role?: string
          created_at?: string
        }
      }
    }
  }
}