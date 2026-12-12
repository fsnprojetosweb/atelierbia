import { useState, type FormEvent } from 'react';
import { AlertCircle, ArrowRight, Calendar, CheckCircle2 } from 'lucide-react';
import { SERVICE_OPTIONS } from '../data/studioData';
import { Reveal } from './Reveal';

interface FormState {
  name: string;
  email: string;
  phone: string;
  service: string;
  eventDate: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  eventDate?: string;
  message?: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  phone: '',
  service: SERVICE_OPTIONS[0],
  eventDate: '',
  message: '',
};

function formatBrazilianPhone(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 11);
  if (digits.length === 0) return '';
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

function formatBrazilianDate(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 8);
  if (digits.length === 0) return '';
  if (digits.length <= 2) return digits;
  if (digits.length <= 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
}

function isoDateToBrazilian(isoValue: string): string {
  const parts = isoValue.split('-');
  if (parts.length !== 3) return '';
  const [year, month, day] = parts;
  return `${day}/${month}/${year}`;
}

function brazilianDateToIso(brValue: string): string {
  if (!/^\d{2}\/\d{2}\/\d{4}$/.test(brValue)) return '';
  const [day, month, year] = brValue.split('/');
  return `${year}-${month}-${day}`;
}

function isValidBrazilianDate(value: string): boolean {
  if (!/^\d{2}\/\d{2}\/\d{4}$/.test(value)) return false;
  const [dayStr, monthStr, yearStr] = value.split('/');
  const day = Number(dayStr);
  const month = Number(monthStr);
  const year = Number(yearStr);
  if (month < 1 || month > 12 || day < 1 || year < 2024 || year > 2100) return false;
  const parsed = new Date(year, month - 1, day);
  return (
    parsed.getFullYear() === year &&
    parsed.getMonth() === month - 1 &&
    parsed.getDate() === day
  );
}

export function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Informe seu nome completo.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailRegex.test(form.email.trim())) {
      nextErrors.email = 'Informe um endereço de e-mail válido.';
    }

    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10) {
      nextErrors.phone = 'Informe um telefone ou WhatsApp com DDD.';
    }

    if (form.eventDate.trim() && !isValidBrazilianDate(form.eventDate.trim())) {
      nextErrors.eventDate = 'Informe uma data válida no formato dd/mm/aaaa.';
    }

    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Conte brevemente sobre o evento ou horário desejado (mín. 10 caracteres).';
    }

    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    window.setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedName(form.name.trim());
      setForm(INITIAL_FORM);
    }, 450);
  };

  const inputBaseClass =
    'mt-2 w-full border bg-[#F3ECE2] px-4 py-3 text-sm text-[#531B24] placeholder:text-[#6A2931]/50 transition-colors duration-200 focus:border-[#531B24] focus:outline-none';

  return (
    <section
      id="contato"
      className="border-t border-[#C6B7A2]/45 bg-[#F3ECE2] py-24 md:py-36"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Studio invitation & contact details */}
          <div className="lg:col-span-5">
            <Reveal y={24}>
              <p className="text-[13px] font-medium tracking-[0.06em] text-[#6A2931]">
                Contato & Reservas
              </p>
              <h2 className="mt-4 font-display text-[clamp(2.1rem,3.6vw,3.25rem)] font-medium leading-[1.1] tracking-[-0.015em] text-[#531B24] [text-wrap:balance]">
                Reserve seu atendimento privativo no ateliê.
              </h2>
              <p className="mt-6 max-w-[44ch] text-[15px] leading-[1.75] text-[#6A2931]">
                Para garantir tranquilidade e dedicação integral, recebemos apenas mediante
                agendamento prévio. Nossa equipe responde às solicitações em até um dia útil.
              </p>
            </Reveal>

            <Reveal delay={0.1} y={24}>
              <dl className="mt-12 divide-y divide-[#C6B7A2]/55 border-y border-[#C6B7A2]/55 text-sm">
                <div className="py-4">
                  <dt className="text-xs font-medium tracking-[0.04em] text-[#6A2931]/80">
                    Endereço
                  </dt>
                  <dd className="mt-1 text-[#531B24]">
                    Alameda Lorena, 1480 — Jardins, São Paulo
                  </dd>
                </div>
                <div className="py-4">
                  <dt className="text-xs font-medium tracking-[0.04em] text-[#6A2931]/80">
                    Horário de Atendimento
                  </dt>
                  <dd className="mt-1 tabular-nums text-[#531B24]">
                    Terça a Sábado · 09h às 20h (com hora marcada)
                  </dd>
                </div>
                <div className="py-4">
                  <dt className="text-xs font-medium tracking-[0.04em] text-[#6A2931]/80">
                    Contato Direto
                  </dt>
                  <dd className="mt-1 flex flex-col gap-1 text-[#531B24]">
                    <a
                      href="mailto:contato@atelierbia.com.br"
                      className="w-fit transition-colors duration-200 hover:text-[#6A2931] hover:underline"
                    >
                      contato@atelierbia.com.br
                    </a>
                    <span className="tabular-nums text-[#6A2931]">(11) 98420-3190</span>
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>

          {/* Right column: Validated luxury contact form */}
          <Reveal delay={0.08} y={28} className="lg:col-span-7">
            <div className="border border-[#C6B7A2]/75 bg-[#E7D8C3]/35 p-7 sm:p-10 md:p-12">
              {submittedName ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex flex-col items-start py-6"
                >
                  <div className="inline-flex h-12 w-12 items-center justify-center border border-[#531B24]/25 bg-[#F3ECE2] text-[#531B24]">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h3 className="mt-6 font-display text-3xl font-medium text-[#531B24]">
                    Solicitação recebida, {submittedName}.
                  </h3>
                  <p className="mt-3 max-w-[46ch] text-[15px] leading-relaxed text-[#6A2931]">
                    Agradecemos pelo seu contato. Nossa conciergerie verificará a disponibilidade
                    de agenda e retornará pelo WhatsApp ou e-mail informado em até 24 horas úteis.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmittedName(null)}
                    className="mt-8 inline-flex min-h-[44px] cursor-pointer items-center border border-[#531B24] px-6 py-2.5 text-sm font-medium text-[#531B24] transition-colors duration-200 hover:bg-[#531B24] hover:text-[#F3ECE2]"
                  >
                    Enviar nova mensagem
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium tracking-[0.03em] text-[#531B24]"
                      >
                        Nome completo
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Ex.: Mariana Albuquerque"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'error-name' : undefined}
                        className={`${inputBaseClass} ${
                          errors.name ? 'border-[#531B24]' : 'border-[#C6B7A2]/80'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="error-name"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#531B24]"
                        >
                          <AlertCircle aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium tracking-[0.03em] text-[#531B24]"
                      >
                        E-mail
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="voce@exemplo.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'error-email' : undefined}
                        className={`${inputBaseClass} ${
                          errors.email ? 'border-[#531B24]' : 'border-[#C6B7A2]/80'
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="error-email"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#531B24]"
                        >
                          <AlertCircle aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-medium tracking-[0.03em] text-[#531B24]"
                      >
                        Telefone / WhatsApp
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        maxLength={15}
                        value={form.phone}
                        onChange={(e) =>
                          setForm({ ...form, phone: formatBrazilianPhone(e.target.value) })
                        }
                        placeholder="(11) 99999-9999"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'error-phone' : undefined}
                        className={`${inputBaseClass} ${
                          errors.phone ? 'border-[#531B24]' : 'border-[#C6B7A2]/80'
                        }`}
                      />
                      {errors.phone && (
                        <p
                          id="error-phone"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#531B24]"
                        >
                          <AlertCircle aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-date"
                        className="block text-xs font-medium tracking-[0.03em] text-[#531B24]"
                      >
                        Data prevista (opcional)
                      </label>
                      <div className="relative mt-2">
                        <input
                          id="contact-date"
                          type="text"
                          inputMode="numeric"
                          maxLength={10}
                          value={form.eventDate}
                          onChange={(e) =>
                            setForm({ ...form, eventDate: formatBrazilianDate(e.target.value) })
                          }
                          placeholder="dd/mm/aaaa"
                          aria-invalid={Boolean(errors.eventDate)}
                          aria-describedby={errors.eventDate ? 'error-date' : undefined}
                          className={`w-full border bg-[#F3ECE2] py-3 pl-4 pr-11 text-sm tabular-nums text-[#531B24] placeholder:text-[#6A2931]/50 transition-colors duration-200 focus:border-[#531B24] focus:outline-none ${
                            errors.eventDate ? 'border-[#531B24]' : 'border-[#C6B7A2]/80'
                          }`}
                        />
                        <div className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-[#6A2931]/80 transition-colors hover:text-[#531B24]">
                          <Calendar aria-hidden="true" className="h-4 w-4" />
                          <input
                            type="date"
                            aria-label="Selecionar data no calendário"
                            tabIndex={-1}
                            value={brazilianDateToIso(form.eventDate)}
                            onChange={(e) => {
                              if (e.target.value) {
                                setForm({
                                  ...form,
                                  eventDate: isoDateToBrazilian(e.target.value),
                                });
                              }
                            }}
                            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                          />
                        </div>
                      </div>
                      {errors.eventDate && (
                        <p
                          id="error-date"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#531B24]"
                        >
                          <AlertCircle aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.eventDate}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-xs font-medium tracking-[0.03em] text-[#531B24]"
                    >
                      Serviço de interesse
                    </label>
                    <select
                      id="contact-service"
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className={`${inputBaseClass} cursor-pointer border-[#C6B7A2]/80`}
                    >
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium tracking-[0.03em] text-[#531B24]"
                    >
                      Detalhes da ocasião
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Conte sobre o horário, local e estilo de beleza que imagina..."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'error-message' : undefined}
                      className={`${inputBaseClass} resize-y ${
                        errors.message ? 'border-[#531B24]' : 'border-[#C6B7A2]/80'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="error-message"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#531B24]"
                      >
                        <AlertCircle aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="group inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-3 bg-[#531B24] px-8 py-3.5 text-sm font-medium tracking-[0.02em] text-[#F3ECE2] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:bg-[#6A2931] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                    >
                      <span>{isSubmitting ? 'Enviando solicitação...' : 'Solicitar Agendamento'}</span>
                      <ArrowRight
                        aria-hidden="true"
                        className="h-4 w-4 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1"
                      />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
