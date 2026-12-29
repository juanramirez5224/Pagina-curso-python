import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  RotateCcw,
  Shuffle,
} from 'lucide-react';
import { InlineCodeText } from '../InlineCodeText';
import type { Flashcard } from '../../types/practice';

interface FlashcardsViewProps {
  cards: Flashcard[];
  masteredIds: Set<string>;
  onToggleMastered: (id: string, mastered: boolean) => void;
}

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function FlashcardsView({
  cards,
  masteredIds,
  onToggleMastered,
}: FlashcardsViewProps) {
  const [topicFilter, setTopicFilter] = useState<string>('todos');
  const [onlyPending, setOnlyPending] = useState(false);
  const [orderedIds, setOrderedIds] = useState<string[]>(() =>
    cards.map((c) => c.id)
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const topics = useMemo(
    () =>
      Array.from(new Set(cards.map((c) => c.topic))).sort((a, b) =>
        a.localeCompare(b, undefined, { numeric: true })
      ),
    [cards]
  );

  const cardMap = useMemo(
    () => new Map(cards.map((c) => [c.id, c])),
    [cards]
  );

  const deck = useMemo(() => {
    const base = orderedIds
      .map((id) => cardMap.get(id))
      .filter((c): c is Flashcard => Boolean(c));
    return base.filter((card) => {
      if (topicFilter !== 'todos' && card.topic !== topicFilter) return false;
      if (onlyPending && masteredIds.has(card.id)) return false;
      return true;
    });
  }, [orderedIds, cardMap, topicFilter, onlyPending, masteredIds]);

  const safeIndex = deck.length > 0 ? Math.min(currentIndex, deck.length - 1) : 0;
  const activeCard = deck[safeIndex] ?? null;

  useEffect(() => {
    setCurrentIndex(0);
    setFlipped(false);
  }, [topicFilter, onlyPending]);

  const goPrev = useCallback(() => {
    if (deck.length === 0) return;
    setCurrentIndex((prev) => (prev - 1 + deck.length) % deck.length);
    setFlipped(false);
  }, [deck.length]);

  const goNext = useCallback(() => {
    if (deck.length === 0) return;
    setCurrentIndex((prev) => (prev + 1) % deck.length);
    setFlipped(false);
  }, [deck.length]);

  const handleShuffle = () => {
    setOrderedIds(shuffleArray(cards.map((c) => c.id)));
    setCurrentIndex(0);
    setFlipped(false);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.code === 'Space') {
        e.preventDefault();
        setFlipped((prev) => !prev);
      } else if (e.key === 'ArrowRight') {
        goNext();
      } else if (e.key === 'ArrowLeft') {
        goPrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goNext, goPrev]);

  const masteredCount = cards.filter((c) => masteredIds.has(c.id)).length;
  const masteredPct = cards.length > 0 ? Math.round((masteredCount / cards.length) * 100) : 0;

  return (
    <div className="thin-scrollbar flex h-full min-h-0 flex-1 flex-col overflow-y-auto p-4 sm:p-6">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-5">
        {/* Top bar: progress & actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex min-w-[200px] flex-1 items-center gap-3">
            <div className="h-2 w-28 overflow-hidden rounded-full bg-slate-100 sm:w-36 dark:bg-slate-800">
              <div
                className="h-full rounded-full bg-teal-500 transition-all"
                style={{ width: `${masteredPct}%` }}
              />
            </div>
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              {masteredCount} / {cards.length} dominadas
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700">
              <input
                type="checkbox"
                checked={onlyPending}
                onChange={(e) => setOnlyPending(e.target.checked)}
                className="rounded border-slate-300 text-teal-600 focus:ring-teal-500 dark:border-slate-600 dark:bg-slate-900"
              />
              Solo pendientes
            </label>

            <button
              type="button"
              onClick={handleShuffle}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <Shuffle className="h-3.5 w-3.5" />
              <span>Barajar</span>
            </button>
          </div>
        </div>

        {/* Topic filter pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setTopicFilter('todos')}
            className={[
              'cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors',
              topicFilter === 'todos'
                ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800',
            ].join(' ')}
          >
            Todos ({cards.length})
          </button>
          {topics.map((topic) => (
            <button
              key={topic}
              type="button"
              onClick={() => setTopicFilter(topic)}
              className={[
                'cursor-pointer rounded-full px-3 py-1 font-mono text-xs font-medium transition-colors',
                topicFilter === topic
                  ? 'bg-teal-600 text-white'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800',
              ].join(' ')}
            >
              {topic}
            </button>
          ))}
        </div>

        {/* Flashcard body */}
        {!activeCard ? (
          <div className="flex min-h-[260px] flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center dark:border-slate-700 dark:bg-slate-900">
            <CheckCircle2 className="h-10 w-10 text-emerald-500" />
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              No hay tarjetas pendientes en este filtro
            </p>
            <button
              type="button"
              onClick={() => {
                setOnlyPending(false);
                setTopicFilter('todos');
              }}
              className="cursor-pointer rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
            >
              Ver todas las tarjetas
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
              <span>
                Tarjeta {safeIndex + 1} de {deck.length}
              </span>
              <span className="hidden sm:inline">
                Atajos: <kbd className="rounded bg-slate-200 px-1 py-0.5 text-[10px] text-slate-700 dark:bg-slate-800 dark:text-slate-300">Espacio</kbd> voltear ·{' '}
                <kbd className="rounded bg-slate-200 px-1 py-0.5 text-[10px] text-slate-700 dark:bg-slate-800 dark:text-slate-300">←</kbd>{' '}
                <kbd className="rounded bg-slate-200 px-1 py-0.5 text-[10px] text-slate-700 dark:bg-slate-800 dark:text-slate-300">→</kbd> cambiar
              </span>
            </div>

            <button
              type="button"
              onClick={() => setFlipped((prev) => !prev)}
              aria-label={flipped ? 'Ver pregunta' : 'Ver respuesta'}
              className={[
                'group flex min-h-[280px] w-full cursor-pointer flex-col justify-between rounded-2xl border p-6 text-left shadow-sm transition-all sm:min-h-[300px] sm:p-8',
                flipped
                  ? 'border-teal-300 bg-teal-50/40 ring-1 ring-teal-500/20 dark:border-teal-700 dark:bg-teal-950/35 dark:ring-teal-500/30'
                  : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700',
              ].join(' ')}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className={[
                      'rounded-md px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider',
                      flipped
                        ? 'bg-teal-600 text-white'
                        : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300',
                    ].join(' ')}
                  >
                    {flipped ? 'Respuesta' : 'Pregunta'}
                  </span>
                  <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                    Tema {activeCard.topic}
                  </span>
                </div>

                {masteredIds.has(activeCard.id) && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300">
                    <CheckCircle2 className="h-3 w-3" />
                    Dominada
                  </span>
                )}
              </div>

              <div className="my-6 space-y-4">
                <p
                  className={
                    flipped
                      ? 'text-base leading-relaxed text-slate-800 sm:text-lg dark:text-slate-200'
                      : 'text-lg font-semibold leading-snug text-slate-900 sm:text-xl dark:text-slate-100'
                  }
                >
                  <InlineCodeText
                    text={flipped ? activeCard.back : activeCard.front}
                  />
                </p>

                {flipped && activeCard.code && (
                  <pre className="thin-scrollbar overflow-x-auto rounded-lg border border-slate-800 bg-slate-950 p-3.5 font-mono text-[12.5px] leading-relaxed text-slate-100">
                    <code>{activeCard.code}</code>
                  </pre>
                )}
              </div>

              <p className="text-center text-xs font-medium text-slate-400 transition-colors group-hover:text-slate-600 dark:text-slate-500 dark:group-hover:text-slate-300">
                Haz clic en la tarjeta o presiona Espacio para {flipped ? 'ver la pregunta' : 'ver la respuesta'}
              </p>
            </button>

            {/* Controls */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Anterior</span>
                </button>
                <button
                  type="button"
                  onClick={() => setFlipped((prev) => !prev)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Voltear</span>
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <span>Siguiente</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="flex items-center gap-2">
                {masteredIds.has(activeCard.id) ? (
                  <button
                    type="button"
                    onClick={() => onToggleMastered(activeCard.id, false)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-800 transition-colors hover:bg-amber-100 dark:border-amber-800/70 dark:bg-amber-950/50 dark:text-amber-300 dark:hover:bg-amber-950"
                  >
                    <span>Repasar después</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      onToggleMastered(activeCard.id, true);
                      if (!onlyPending) goNext();
                    }}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-500"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>Lo domino</span>
                  </button>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
