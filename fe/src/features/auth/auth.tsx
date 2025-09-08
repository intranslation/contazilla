import { useState } from "react";
import { Layout } from "@/components/Layout";
import { SignInForm } from "./components/sign-in-form";
import { SignUpForm } from "./components/sign-up-form";

type AuthMode = "signin" | "signup";

export default function Auth() {
  const [mode, setMode] = useState<AuthMode>("signin");

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
        <div className="container mx-auto px-4 py-16">
          <div className="flex items-center justify-center min-h-[calc(100vh-200px)]">
            <div className="w-full max-w-md">
              {mode === "signin" ? (
                <SignInForm onSwitchToSignUp={() => setMode("signup")} />
              ) : (
                <SignUpForm onSwitchToSignIn={() => setMode("signin")} />
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
