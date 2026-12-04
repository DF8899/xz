import { api } from "@/lib/api";
import { MOCK } from "@/lib/mock/enabled";

export interface CurrentUser {
  id: string;
  name: string;
  username: string;
  email: string;
  avatar: string;
  role: string;
}

const MOCK_USER: CurrentUser = {
  id: "1",
  name: "XZ",
  username: "xz",
  email: "",
  avatar: "",
  role: "operator",
};

export const auth = {
  // 会话 token 仅存在于后端下发的 HttpOnly cookie，前端 JS 无法读取。
  // 登录态与当前用户统一通过后端 /api/auth/me 获取。
  async fetchCurrentUser(): Promise<CurrentUser | null> {
    if (MOCK) return MOCK_USER;
    try {
      const u = await api.me();
      return {
        id: "1",
        name: u.username,
        username: u.username,
        email: "",
        avatar: "",
        role: u.role,
      };
    } catch {
      return null;
    }
  },

  // 登出：由后端清除 HttpOnly cookie（前端无法自行清除）。
  async logout(): Promise<void> {
    if (MOCK) return;
    try {
      await api.logout();
    } catch {
      // 登出接口失败也继续跳转登录页。
    }
  },
};
