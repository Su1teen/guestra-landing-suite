import { ButtonLink, StartLearning } from "@/components/site/ui";

const NotFound = () => (
  <main className="flex min-h-[80svh] items-center pb-20 pt-36">
    <div className="wrap flex flex-col items-center text-center">
      <span className="orb h-20 w-20 opacity-60 grayscale" aria-hidden />
      <h1 className="display mt-10 text-[clamp(2.5rem,6vw,4.5rem)]">Такой страницы нет</h1>
      <p className="lead mt-5 max-w-lg">Возможно, она осталась на прежнем сайте Guestra. Сейчас на сайте Академия и Работа.</p>
      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <ButtonLink to="/" variant="soft">
          На главную
        </ButtonLink>
        <StartLearning />
      </div>
    </div>
  </main>
);

export default NotFound;
