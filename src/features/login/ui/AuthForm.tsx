import { Label, Input, Button } from "@/shared/ui";
import { useState, type FormEvent } from "react";
import { useLogin } from "../model/useLogin";

function AuthForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { loginUser, isLoading } = useLogin();

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    loginUser(email, password);
  };

  return (
    <form onSubmit={onSubmit} className="space-y-4 max-w-sm w-full mx-auto">
      <div>
        <Label htmlFor="email">Email</Label>
        <Input
          disabled={isLoading}
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <div>
        <Label htmlFor="password">Password</Label>
        <Input
          id="password"
          type="password"
          disabled={isLoading}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
      <Button type="submit" className="w-full" disabled={isLoading}>
        Login
      </Button>
    </form>
  );
}

export default AuthForm;
