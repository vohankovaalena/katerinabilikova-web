export interface ContactMessage {
  /** Začátek předmětu v jazyce stránky. */
  subject: string;
  name: string;
  email: string;
  phone: string;
  audience: string;
  text: string;
}

/** Sestaví odkaz, který otevře e-mailový program s předvyplněnou zprávou. */
export function buildMailtoUrl(recipient: string, message: ContactMessage): string {
  const subject = `${message.subject}: ${message.name} (${message.audience})`;
  const body = [message.text, '', message.name, message.email, message.phone].join('\r\n').trimEnd();

  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
