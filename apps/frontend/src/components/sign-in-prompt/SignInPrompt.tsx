import { SignInButton } from "@clerk/react";
import "./SignInPrompt.css";

interface SignInPromptProps {
  message: string;
}

export function SignInPrompt({ message }: SignInPromptProps) {
  return (
    <section className="sign-in-prompt">
      <h2>{message}</h2>
      <SignInButton>
        <button type="button">Sign in or create an account</button>
      </SignInButton>
    </section>
  );
}
