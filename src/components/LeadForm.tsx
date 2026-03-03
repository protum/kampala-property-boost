import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

interface LeadFormProps {
  formType: "audit" | "kit";
}

const headaches = [
  "Late rent payments",
  "Tenant disputes",
  "Maintenance backlog",
  "Vacant units",
  "Poor reporting / no visibility",
  "Living abroad, hard to manage remotely",
  "Other",
];

const LeadForm = ({ formType }: LeadFormProps) => {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    area: "",
    units: "",
    headache: "",
  });

  const update = (field: string, value: string) => setForm((p) => ({ ...p, [field]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      toast.error("Name and phone are required.");
      return;
    }
    setSubmitting(true);
    // Simulate form submission
    await new Promise((r) => setTimeout(r, 800));
    setSubmitting(false);
    toast.success("Submitted! We'll be in touch shortly.");
    navigate("/thank-you");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-md mx-auto">
      <div>
        <Label htmlFor="name">Full Name *</Label>
        <Input id="name" value={form.name} onChange={(e) => update("name", e.target.value)} placeholder="e.g. Grace Nantume" required />
      </div>
      <div>
        <Label htmlFor="phone">Phone (WhatsApp) *</Label>
        <Input id="phone" type="tel" value={form.phone} onChange={(e) => update("phone", e.target.value)} placeholder="e.g. 0752-247354" required />
      </div>
      <div>
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" value={form.email} onChange={(e) => update("email", e.target.value)} placeholder="you@email.com" />
      </div>
      <div>
        <Label htmlFor="area">Property Area</Label>
        <Input id="area" value={form.area} onChange={(e) => update("area", e.target.value)} placeholder="e.g. Ntinda, Naguru" />
      </div>
      <div>
        <Label htmlFor="units">Number of Units</Label>
        <Input id="units" type="number" min="1" value={form.units} onChange={(e) => update("units", e.target.value)} placeholder="e.g. 6" />
      </div>
      <div>
        <Label>Biggest Headache</Label>
        <Select onValueChange={(v) => update("headache", v)}>
          <SelectTrigger><SelectValue placeholder="Select..." /></SelectTrigger>
          <SelectContent>
            {headaches.map((h) => (
              <SelectItem key={h} value={h}>{h}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <Button type="submit" disabled={submitting} className="w-full bg-amber hover:bg-amber-dark text-accent-foreground font-semibold py-3 text-base">
        {submitting ? "Submitting…" : formType === "audit" ? "Book My Free Audit" : "Send Me the Kit"}
      </Button>
      <p className="text-xs text-muted-foreground text-center">No spam. Your data stays private.</p>
    </form>
  );
};

export default LeadForm;
