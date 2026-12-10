import React, { useEffect, useRef, useState } from "react";
import { Button } from "./ui/button";

type Status = "idle" | "loading" | "success" | "error";

// Dark rule like the rest of the site; the accent only marks the focused field
const fieldClass =
  "border-dark mt-1.5 h-8 border-b px-1 outline-none transition-[border-color,box-shadow] focus:border-clay focus:shadow-[0_1px_0_0_var(--color-accent-ink)]";

export interface FormLabels {
  name: string;
  surname: string;
  company: string;
  email: string;
  message: string;
  send: string;
  success: string;
  error: string;
}

export default function Form({ labels }: { labels: FormLabels }) {
  const [status, setStatus] = useState<Status>("idle");
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (status !== "success") return;

    const timer = setTimeout(() => setStatus("idle"), 5000);
    return () => clearTimeout(timer);
  }, [status]);

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const payload = new FormData(e.currentTarget);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        body: payload,
      });

      const data = await response.json();

      if (data.success) {
        setStatus("success");
        formRef.current?.reset();
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
    }
  };

  return (
    <div className="bg-light @container space-y-6 overflow-hidden p-6 sm:p-8">
      <form ref={formRef} onSubmit={handleSubmit} className="space-y-8">
        <fieldset className="space-y-8">
          <div className="flex flex-col gap-4 @sm:flex-row">
            <div className="flex w-full flex-col">
              <label
                className="text-dark text-sm font-semibold"
                htmlFor="name"
              >
                {labels.name}
              </label>
              <input
                className={fieldClass}
                type="text"
                name="name"
                id="name"
              />
            </div>
            <div className="flex w-full flex-col">
              <label
                className="text-dark text-sm font-semibold"
                htmlFor="surname"
              >
                {labels.surname}
              </label>
              <input
                type="text"
                name="surname"
                id="surname"
                className={fieldClass}
              />
            </div>
          </div>
          <div className="flex flex-col">
            <label
              className="text-dark text-sm font-semibold"
              htmlFor="companyName"
            >
              {labels.company}
            </label>
            <input
              name="companyName"
              id="companyName"
              type="text"
              className={fieldClass}
            />
          </div>
        </fieldset>

        <fieldset className="flex flex-col">
          <label
            className="text-dark text-sm font-semibold"
            htmlFor="email"
          >
            {labels.email}
          </label>
          <input
            type="email"
            name="email"
            id="email"
            className={fieldClass}
          />
        </fieldset>

        <fieldset className="flex flex-col">
          <label
            className="text-dark text-sm font-semibold"
            htmlFor="message"
          >
            {labels.message}
          </label>
          <textarea
            rows={3}
            name="message"
            id="message"
            className={fieldClass}
          ></textarea>
        </fieldset>

        {/* Honeypot: hidden from real users, bots tend to fill every field */}
        <input
          type="text"
          name="company_website"
          tabIndex={-1}
          autoComplete="off"
          className="absolute left-[-9999px] opacity-0"
          aria-hidden="true"
        />

        <Button type="submit" size={"lg"} className="ml-auto">
          {labels.send}
        </Button>
      </form>

      {status === "success" && (
        <div
          className="w-fit rounded-xs bg-green-100 px-3 py-1.5 text-green-900"
          aria-live="polite"
        >
          {labels.success}
        </div>
      )}

      {status === "error" && (
        <div className="w-fit rounded-xs bg-red-50 px-3 py-1.5 text-red-900">
          {labels.error}
        </div>
      )}
    </div>
  );
}
