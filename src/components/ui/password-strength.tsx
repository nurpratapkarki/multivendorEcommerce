import { Check, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface PasswordStrengthProps {
  password: string;
}

export const PasswordStrength = ({ password }: PasswordStrengthProps) => {
  const checks = {
    length: password.length >= 8,
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    number: /[0-9]/.test(password),
    special: /[^A-Za-z0-9]/.test(password),
  };

  const strength = Object.values(checks).filter(Boolean).length;
  
  const getStrengthText = () => {
    if (strength === 0) return "";
    if (strength <= 2) return "Weak";
    if (strength <= 3) return "Fair";
    if (strength <= 4) return "Good";
    return "Strong";
  };

  const getStrengthColor = () => {
    if (strength <= 2) return "bg-destructive";
    if (strength <= 3) return "bg-warning";
    if (strength <= 4) return "bg-info";
    return "bg-success";
  };

  if (!password) return null;

  return (
    <div className="space-y-2">
      {/* Strength Bar */}
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((level) => (
          <div
            key={level}
            className={cn(
              "h-1 flex-1 rounded-full transition-all",
              level <= strength ? getStrengthColor() : "bg-muted"
            )}
          />
        ))}
      </div>
      
      {/* Strength Text */}
      {password && (
        <p className={cn(
          "text-sm font-medium",
          strength <= 2 && "text-destructive",
          strength === 3 && "text-warning",
          strength === 4 && "text-info",
          strength === 5 && "text-success"
        )}>
          Password strength: {getStrengthText()}
        </p>
      )}

      {/* Requirements Checklist */}
      <div className="space-y-1 text-xs">
        <RequirementItem met={checks.length} text="At least 8 characters" />
        <RequirementItem met={checks.uppercase} text="One uppercase letter" />
        <RequirementItem met={checks.lowercase} text="One lowercase letter" />
        <RequirementItem met={checks.number} text="One number" />
        <RequirementItem met={checks.special} text="One special character" />
      </div>
    </div>
  );
};

const RequirementItem = ({ met, text }: { met: boolean; text: string }) => (
  <div className={cn("flex items-center gap-2", met ? "text-success" : "text-muted-foreground")}>
    {met ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />}
    <span>{text}</span>
  </div>
);
