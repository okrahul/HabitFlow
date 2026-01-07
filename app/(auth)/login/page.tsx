"use client";

import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const supabase = createClient();

  const handleLogin = async () => {
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${location.origin}/auth/callback`,
      },
    });
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="w-full max-w-sm shadow-lg">
        <CardHeader>
          <CardTitle className="text-center text-xl font-semibold">
            Sign In to Mind Lodger
          </CardTitle>
        </CardHeader>

        <CardContent className="flex flex-col gap-4">
          <Button
            onClick={handleLogin}
            className="w-full bg-black text-white hover:bg-gray-800"
          >
            Continue with Google
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
