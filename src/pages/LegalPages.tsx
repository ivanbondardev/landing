import { Link } from "react-router-dom";
import { SITE } from "../config/site";
import { useLocale } from "../i18n/helpers";

export function PrivacyPage() {
  const { locale } = useLocale();
  const isUk = locale === "uk";

  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-14 sm:px-6">
      <div className="mono-label text-[var(--accent)]">PRIVACY</div>
      <h1 className="text-3xl font-bold tracking-tight">
        {isUk ? "Що ми збираємо, а чого — ні." : "What is collected, and what isn’t."}
      </h1>
      <div className="space-y-4 text-sm leading-relaxed text-[var(--muted)]">
        <p>
          {isUk
            ? `${SITE.brand} не використовує рекламних cookies, сторонніх ретаргетинг-пікселів чи брокерів даних. Налаштування теми (Dark/Light) зберігається локально лише у вашому браузері (localStorage).`
            : `${SITE.brand} uses zero advertising cookies, zero retargeting pixels, and zero third-party data brokers. Your theme preference (Dark/Light) is stored strictly locally in your browser (localStorage).`}
        </p>
        <p>
          {isUk
            ? "Результати AI Readiness Quiz обчислюються на 100% у вашому браузері й нікуди не відправляються автоматично. Інформація, яку ви добровільно передаєте в брифі або повідомленні в LinkedIn, використовується виключно для підготовки відповіді на ваш запит."
            : "AI Readiness Quiz scores are calculated 100% locally in your browser and never transmitted automatically. Information you voluntarily send in a brief or LinkedIn message is used solely to respond to your inquiry."}
        </p>
      </div>
    </div>
  );
}

export function SecurityPage() {
  const { locale } = useLocale();
  const isUk = locale === "uk";

  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-14 sm:px-6">
      <div className="mono-label text-[var(--accent)]">SECURITY</div>
      <h1 className="text-3xl font-bold tracking-tight">
        {isUk ? "Безпека та відповідальне розкриття." : "Security & responsible disclosure."}
      </h1>
      <div className="space-y-4 text-sm leading-relaxed text-[var(--muted)]">
        <p>
          {isUk
            ? "Усі клієнтські проєкти проєктуються за принципом мінімальних привілеїв: дані залишаються у вашому VPC або на zero-data-retention API, секрети ніколи не комітяться в репозиторій, а моделі не навчаються на ваших пропрієтарних документах."
            : "All client systems are architected with least-privilege defaults: data stays inside your VPC or zero-data-retention endpoints, secrets never enter repositories, and proprietary documents are never used for third-party model training."}
        </p>
        <p>
          {isUk
            ? "Якщо ви знайшли проблему безпеки на цьому сайті, повідомте напряму через LinkedIn (див. також /.well-known/security.txt)."
            : "If you discover a security issue on this site, please report it directly via LinkedIn (see also /.well-known/security.txt)."}
        </p>
      </div>
    </div>
  );
}

export function NotFoundPage() {
  const { locale, to } = useLocale();
  const isUk = locale === "uk";

  return (
    <div className="mx-auto max-w-2xl space-y-5 px-4 py-24 text-center sm:px-6">
      <div className="mono-label text-[var(--accent)]">404</div>
      <h1 className="text-3xl font-bold tracking-tight">
        {isUk ? "Сторінку не знайдено" : "Page not found"}
      </h1>
      <p className="text-sm text-[var(--muted)]">
        {isUk
          ? "Цей маршрут не існує або був перенесений."
          : "This route does not exist or has moved."}
      </p>
      <Link
        to={to("/")}
        className="inline-flex rounded-md bg-[var(--accent)] px-4 py-2.5 text-xs font-semibold text-[var(--accent-fg)]"
      >
        {isUk ? "На головну" : "Back to home"}
      </Link>
    </div>
  );
}
