export type TableName =
  | "Roles"
  | "Users"
  | "News"
  | "Services"
  | "SiteContent"
  | "Orders";

export interface RoleRecord {
  id: string;
  name: string;
  description: string;
  permissions: string;
  is_system: boolean | string;
  created_at: string;
}

export interface UserRecord {
  id: string;
  name: string;
  email: string;
  password_hash: string;
  role_id: string;
  status: "active" | "inactive" | string;
  created_at: string;
  updated_at: string;
}

export interface SafeUser {
  id: string;
  name: string;
  email: string;
  role_id: string;
  role_name: string;
  status: "active" | "inactive" | string;
  created_at: string;
  updated_at: string;
}

export interface NewsRecord {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  thumbnail_path: string;
  status: "draft" | "published" | string;
  author_id: string;
  created_at: string;
  updated_at: string;
}

export interface ServiceRecord {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  icon_shape: "circle" | "tilt-right" | "tilt-left" | string;
  accent: "violet" | "lime" | "magenta" | string;
  sort_order: number | string;
  created_at: string;
  updated_at: string;
}

export interface SiteContentRecord {
  id: string;
  section: string;
  data: string;
  updated_at: string;
}

export interface SessionPayload {
  userId: string;
  email: string;
  name: string;
  roleId: string;
  roleName: string;
}
