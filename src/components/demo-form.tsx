import { useState, type FormEvent } from "react";
import { z } from "zod";
import { CheckCircle2 } from "lucide-react";

export type Field = { name: string; label: string; type?: "text" | "email" | "textarea" | "select"; options?: string[]; placeholder?: string };

const inputCls = "mt-1 w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm outline-none focus:border-ring focus:ring-2 focus:ring-ring/30";

export function DemoForm({ fields, schema, submitLabel, successTitle }: { fields: Field[]; schema: z.ZodObject<z.ZodRawShape>; submitLabel: string; successTitle: string }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const res = schema.safeParse(data);
    if (!res.success) {
      const errs: Record<string, string> = {};
      res.error.issues.forEach((i) => { errs[String(i.path[0])] ??= i.message; });
      setErrors(errs);
      return;
    }
    setErrors({});
    setDone(true);
  }

  if (done)
    return (
      <div className="rounded-xl border bg-card p-8 text-center shadow-card">
        <CheckCircle2 className="mx-auto h-12 w-12 text-accent" />
        <h3 className="mt-4 text-xl font-bold text-primary">{successTitle}</h3>
        <p className="mt-2 text-sm text-muted-foreground">This is a demo form. Your details were checked but not sent or stored anywhere.</p>
        <button onClick={() => setDone(false)} className="mt-5 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground">Submit another</button>
      </div>
    );

  return (
    <form noValidate onSubmit={onSubmit} className="space-y-4 rounded-xl border bg-card p-6 shadow-card md:p-8">
      {fields.map((f) => (
        <label key={f.name} className="block text-sm font-medium text-primary">
          {f.label} <span className="text-destructive">*</span>
          {f.type === "textarea" ? (
            <textarea name={f.name} rows={4} placeholder={f.placeholder} className={inputCls} />
          ) : f.type === "select" ? (
            <select name={f.name} defaultValue="" className={inputCls}>
              <option value="" disabled>Select…</option>
              {f.options?.map((o) => <option key={o}>{o}</option>)}
            </select>
          ) : (
            <input name={f.name} type={f.type ?? "text"} placeholder={f.placeholder} className={inputCls} />
          )}
          {errors[f.name] && <span className="mt-1 block text-xs text-destructive">{errors[f.name]}</span>}
        </label>
      ))}
      <button type="submit" className="w-full rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90">{submitLabel}</button>
      <p className="text-center text-xs text-muted-foreground">Demo only — no information is sent to any organisation.</p>
    </form>
  );
}

const req = (label: string, max = 200) => z.string().trim().min(1, `${label} is required`).max(max, `${label} is too long`);
export const contactSchema = z.object({
  name: req("Name", 100),
  email: req("Email", 255).email("Enter a valid email"),
  idea: req("Startup idea", 200),
  message: req("Message", 1000),
});
export const applySchema = z.object({
  name: req("Full name", 100),
  email: req("Email", 255).email("Enter a valid email"),
  city: req("City", 100),
  stage: z.string().min(1, "Please choose a stage"),
  startup: req("Startup name or idea title", 120),
  problem: req("Problem you are solving", 1000),
});
