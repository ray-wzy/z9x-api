import "next-auth";

declare module "next-auth" {
  interface Session {
    githubId?: string | null;
    role?: string;
    profileId?: string | null;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    githubId?: string;
    role?: string;
    profileId?: string | null;
    profileName?: string;
  }
}
