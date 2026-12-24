'use client';

/*
 * The configurator page. The car stays in view while the options scroll: beside them on
 * a wide window, above them on a phone. The whole state is in the address (useBuild).
 */
import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { Button, IconButton } from '@/components/ui/Button';
import {
  CartIcon,
  CloseIcon,
  DownloadIcon,
  EyeIcon,
  LinkIcon,
  ResetIcon,
} from '@/components/ui/Icon';
import { Segmented } from '@/components/ui/Segmented';
import { Select } from '@/components/ui/Select';
import { useToast } from '@/components/ui/Toast';
import {
  buildLines,
  buildToQuery,
  buildTotal,
  carName,
  cars,
  getCar,
  getPaint,
  moveToCar,
  optionsFor,
  slotGroups,
  type Slot,
  type SlotGroup,
} from '@/lib/configurator';
import { site } from '@/lib/site';
import { useBuild } from '@/lib/useBuild';
import { formatPrice, t } from '@/lib/utils';
import { getDictionary } from '@/i18n';
import { localePath, type Locale } from '@/i18n/config';
import { OptionList } from './OptionList';
import { PaintPicker } from './PaintPicker';
import { savePicture } from './savePicture';
import { describeBuild, Showroom } from './Showroom';
import { useAddSet } from './useAddSet';

const groupOf = (slot: Slot): SlotGroup =>
  slotGroups.find((group) => (group.slots as readonly Slot[]).includes(slot))!.id;

export function Configurator({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const text = dict.configurator;
  const toast = useToast();
  const addSet = useAddSet(locale);
  const { build, car, setCar, setPaint, setPart, setParts } = useBuild({ inAddress: true });
  const [group, setGroup] = useState<SlotGroup>('front');
  /* The camera waits for the first choice, so the page opens on the whole car. */
  const [close, setClose] = useState(false);
  const [highlight, setHighlight] = useState<Slot | null>(null);
  const [stock, setStock] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const lines = buildLines(build.parts);
  const total = formatPrice(buildTotal(build.parts), locale);
  /* A tab without parts for this car would be a dead end, so it is left out. */
  const tabs = slotGroups.filter((item) =>
    item.slots.some((slot) => optionsFor(car, slot).length > 0),
  );
  const tab = tabs.find((item) => item.id === group) ?? tabs[0]!;
  const slots = tab.slots as readonly Slot[];
  const available = slots.filter((slot) => optionsFor(car, slot).length > 0);
  const name = carName(car, locale);

  function openGroup(next: SlotGroup, slot: Slot | null = null) {
    setGroup(next);
    setHighlight(slot);
    setClose(true);
    setStock(false);
  }

  function changeCar(slug: string) {
    const next = getCar(slug);
    if (!next) return;
    const before = lines.length;
    setCar(slug);
    setClose(false);
    if (before > 0 && buildLines(moveToCar(next, build.parts)).length < before) {
      toast({ text: text.moved(carName(next, locale)) });
    }
  }

  async function share() {
    const path = localePath(locale, '/configurator');
    const url = `${window.location.origin}${path}?${buildToQuery(build)}`;
    try {
      await navigator.clipboard.writeText(url);
      toast({ text: text.shared });
    } catch {
      toast({ text: text.shareFailed });
    }
  }

  async function download() {
    /* The picture lists the parts, so it never shows the car without them. */
    flushSync(() => setStock(false));
    const svg = stageRef.current?.querySelector<SVGSVGElement>('svg.car');
    if (!svg) return;
    await savePicture({
      svg,
      paint: getPaint(build.paint).hex,
      title: name,
      total,
      lines: lines.map(
        (line) => `${t(line.product.name, locale)}, ${dict.finishes[line.variant.finish]}`,
      ),
      address: new URL(site.url).host,
      fileName: `bodykit-${car.slug}.png`,
    });
  }

  return (
    <div className="tool-page grid items-start gap-x-6 lg:mx-auto lg:mt-5 lg:w-full lg:max-w-[83rem] lg:px-6 lg:grid-cols-[minmax(0,1fr)_24rem]">
      <div className="sticky top-16 z-20 min-w-0 lg:top-20">
        <div
          ref={stageRef}
          className="relative overflow-hidden border-y border-border-subtle bg-surface shadow-sm lg:rounded-2xl lg:border"
        >
          <div className="relative z-10 flex items-center justify-between gap-3 p-2.5 max-[22rem]:flex-wrap max-[22rem]:gap-2 sm:p-4">
            <Select
              value={car.slug}
              onChange={changeCar}
              ariaLabel={text.car}
              options={cars.map((item) => ({
                value: item.slug,
                label: carName(item, locale),
                hint: item.years,
              }))}
              className="min-w-0 flex-1 max-[22rem]:basis-full sm:max-w-72"
            />
            <PaintPicker
              value={build.paint}
              onChange={setPaint}
              label={text.paint}
              locale={locale}
              name="paint"
              className="hidden sm:block"
            />
            <div className="flex rounded-md border border-border-subtle bg-surface sm:hidden">
              <StageTools
                {...{ text, stock, share, download }}
                onStock={() => setStock(!stock)}
                onReset={() => setParts({})}
                empty={lines.length === 0}
              />
            </div>
          </div>
          <Showroom
            car={car}
            paint={build.paint}
            parts={stock ? {} : build.parts}
            label={describeBuild(car, build.paint, stock ? {} : build.parts, locale, dict)}
            uid="tool"
            focus={close && !stock ? tab.id : null}
            highlight={highlight}
            className="-mt-16 px-2 pb-3 pt-[4.5rem] sm:-mt-[4.5rem] sm:px-6 sm:pb-6 sm:pt-24 lg:pb-[clamp(2rem,9vh,6rem)] lg:pt-[clamp(6rem,18vh,11rem)]"
            cameraClassName="max-w-[24rem] sm:max-w-[40rem] lg:max-w-[64rem]"
            spots={
              stock
                ? []
                : slotGroups
                    .flatMap((item) => item.slots as readonly Slot[])
                    .filter((slot) => optionsFor(car, slot).length > 0)
                    .map((slot) => ({
                      slot,
                      label: text.slots[slot],
                      pressed: Boolean(build.parts[slot]),
                      onClick: () => {
                        openGroup(groupOf(slot), slot);
                        panelRef.current
                          ?.querySelector(`[data-slot="${slot}"]`)
                          ?.scrollIntoView({ block: 'nearest' });
                      },
                    }))
            }
          />
          <div className="hidden items-center justify-between gap-3 border-t border-border-subtle px-4 py-2 sm:flex">
            <p className="text-sm text-text-muted">{text.drawingNote}</p>
            <div className="flex shrink-0">
              <StageTools
                {...{ text, stock, share, download }}
                onStock={() => setStock(!stock)}
                onReset={() => setParts({})}
                empty={lines.length === 0}
              />
            </div>
          </div>
        </div>
      </div>

      <div ref={panelRef} className="min-w-0 px-4 pt-4 sm:px-6 lg:px-0 lg:pb-0 lg:pt-0">
        <div className="sm:hidden">
          <PaintPicker
            value={build.paint}
            onChange={setPaint}
            label={text.paint}
            locale={locale}
            name="paint-phone"
            className="mb-4 flex justify-center"
          />
        </div>
        <Segmented
          label={text.parts}
          value={tab.id}
          onChange={(next) => openGroup(next)}
          options={tabs.map((item) => ({ value: item.id, label: text.groups[item.id] }))}
        />

        <div className="mt-5 flex flex-col gap-7">
          {available.map((slot) => (
            <div key={slot} data-slot={slot} className="scroll-mt-80 lg:scroll-mt-24">
              <OptionList
                slot={slot}
                car={car}
                paint={build.paint}
                parts={build.parts}
                locale={locale}
                onChange={(variantId) => {
                  setPart(slot, variantId);
                  setHighlight(null);
                  setClose(true);
                  setStock(false);
                }}
              />
            </div>
          ))}
        </div>

        <section aria-labelledby="set-heading" className="sheet mt-7 p-4 sm:p-5">
          <h2 id="set-heading" className="text-[1.0625rem]">
            {text.yourSet}
          </h2>
          {lines.length === 0 ? (
            <p className="mt-2 text-text-secondary">{text.empty}</p>
          ) : (
            <ul className="mt-1.5 divide-y divide-border-subtle">
              {lines.map((line) => (
                <li key={line.slot} className="flex items-center gap-2 py-1.5">
                  <span className="min-w-0 flex-1 py-1 text-[0.9375rem] leading-snug">
                    <span className="font-semibold text-text-primary">
                      {t(line.product.name, locale)}
                    </span>
                    <span className="block text-sm text-text-muted">
                      {dict.finishes[line.variant.finish]}
                    </span>
                  </span>
                  <span className="type-data shrink-0 text-sm text-text-secondary">
                    {formatPrice(line.price, locale)}
                  </span>
                  <IconButton
                    label={text.remove(t(line.product.name, locale))}
                    onClick={() => setPart(line.slot, undefined)}
                    className="-mr-2 size-9"
                  >
                    <CloseIcon className="size-4" />
                  </IconButton>
                </li>
              ))}
            </ul>
          )}
          <div className="mt-3 hidden border-t border-border-subtle pt-4 lg:block">
            <Totals {...{ text, total }} count={lines.length} />
            <Button
              size="lg"
              className="mt-3 w-full"
              disabled={lines.length === 0}
              onClick={() => addSet(build.parts)}
            >
              <CartIcon className="size-5" />
              {text.addToCart}
            </Button>
          </div>
        </section>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-3 border-t border-border-subtle bg-surface px-4 py-2.5 shadow-lg lg:hidden">
        <Totals {...{ text, total }} count={lines.length} />
        <Button size="lg" disabled={lines.length === 0} onClick={() => addSet(build.parts)}>
          <CartIcon className="size-5 max-[23rem]:hidden" />
          {text.addToCart}
        </Button>
      </div>
    </div>
  );
}

type Text = ReturnType<typeof getDictionary>['configurator'];

function Totals({ text, total, count }: { text: Text; total: string; count: number }) {
  return (
    <p aria-live="polite" className="min-w-0">
      <span className="type-display block text-[1.125rem] leading-tight text-text-primary min-[23rem]:text-[1.375rem] lg:text-[1.75rem]">
        {total}
      </span>
      <span className="block text-sm text-text-muted">{text.partCount(count)}</span>
    </p>
  );
}

function StageTools({
  text,
  stock,
  empty,
  onStock,
  onReset,
  share,
  download,
}: {
  text: Text;
  stock: boolean;
  empty: boolean;
  onStock: () => void;
  onReset: () => void;
  share: () => void;
  download: () => void;
}) {
  return (
    <>
      <IconButton
        label={stock ? text.compareOff : text.compare}
        aria-pressed={stock}
        disabled={empty}
        onClick={onStock}
        className="aria-pressed:bg-accent aria-pressed:text-white"
      >
        <EyeIcon className="size-5" />
      </IconButton>
      <IconButton label={text.share} onClick={share}>
        <LinkIcon className="size-5" />
      </IconButton>
      <IconButton label={text.picture} onClick={download}>
        <DownloadIcon className="size-5" />
      </IconButton>
      <IconButton label={text.reset} disabled={empty} onClick={onReset}>
        <ResetIcon className="size-5" />
      </IconButton>
    </>
  );
}
