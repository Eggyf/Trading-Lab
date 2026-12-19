"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface FilterCardProps {
  title: string;
  description: string;
  children: React.ReactNode;
}

export function FilterCard({ title, description, children }: FilterCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {children}
      </CardContent>
    </Card>
  );
}

interface NumberFilterProps {
  label: string;
  placeholder: string;
  value: string | undefined;
  onChange: (value: string | undefined) => void;
  step?: string;
  type?: "number" | "text";
}

export function NumberFilter({ label, placeholder, value, onChange, step = "any", type = "number" }: NumberFilterProps) {
  return (
    <div>
      <Label htmlFor={label.toLowerCase().replace(/\s+/g, "_")}>{label}</Label>
      <Input
        id={label.toLowerCase().replace(/\s+/g, "_")}
        type={type}
        step={step}
        placeholder={placeholder}
        value={value || ""}
        onChange={(e) => onChange(e.target.value ? parseFloat(e.target.value).toString() : undefined)}
        className="w-full"
      />
    </div>
  );
}
