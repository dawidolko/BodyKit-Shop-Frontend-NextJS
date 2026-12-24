/* Draws the built car with its parts and price on a canvas and downloads it as a PNG. */

export type Poster = {
  svg: SVGSVGElement;
  paint: string;
  title: string;
  lines: string[];
  total: string;
  address: string;
  fileName: string;
};

const WIDTH = 2400;
const HEIGHT = 1350;

/** The colour comes from a stylesheet on the page, so the copy needs it written in. */
function toImage(svg: SVGSVGElement, paint: string): Promise<HTMLImageElement> {
  const copy = svg.cloneNode(true) as SVGSVGElement;
  copy.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  copy.setAttribute('viewBox', '20 24 1160 372');
  copy.setAttribute('width', '2200');
  copy.setAttribute('height', String(Math.round((2200 * 372) / 1160)));
  copy.querySelectorAll('.car-paint').forEach((node) => node.setAttribute('fill', paint));
  copy.querySelectorAll('.car-pointer').forEach((node) => node.remove());
  const image = new Image();
  const source = new XMLSerializer().serializeToString(copy);
  return new Promise((resolve, reject) => {
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(source)}`;
  });
}

export async function savePicture(poster: Poster): Promise<void> {
  const image = await toImage(poster.svg, poster.paint);
  const canvas = Object.assign(document.createElement('canvas'), { width: WIDTH, height: HEIGHT });
  const context = canvas.getContext('2d')!;
  const horizon = 860;

  const wall = context.createLinearGradient(0, 0, 0, horizon);
  wall.addColorStop(0, '#f3f5f8');
  wall.addColorStop(1, '#dfe4ea');
  context.fillStyle = wall;
  context.fillRect(0, 0, WIDTH, horizon);
  const floor = context.createLinearGradient(0, horizon, 0, HEIGHT);
  floor.addColorStop(0, '#c6cdd7');
  floor.addColorStop(1, '#e4e8ed');
  context.fillStyle = floor;
  context.fillRect(0, horizon, WIDTH, HEIGHT - horizon);

  context.drawImage(image, 100, 270);

  const font = getComputedStyle(document.body).fontFamily;
  const display = getComputedStyle(document.querySelector('h1')!).fontFamily;
  context.fillStyle = '#0a1a33';
  context.textBaseline = 'alphabetic';
  context.font = `italic 800 92px ${display}`;
  context.fillText(poster.title, 100, 170);
  context.textAlign = 'right';
  context.fillText(poster.total, WIDTH - 100, 170);
  context.textAlign = 'left';

  /* Up to ten parts in two columns under the car. */
  context.font = `600 38px ${font}`;
  poster.lines.forEach((line, index) => {
    const column = Math.floor(index / 5);
    context.fillText(line, 100 + column * 1000, 1070 + (index % 5) * 54);
  });
  context.fillStyle = '#465469';
  context.textAlign = 'right';
  context.font = `500 34px ${font}`;
  context.fillText(poster.address, WIDTH - 100, HEIGHT - 60);

  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'));
  if (!blob) throw new Error('The canvas gave no picture');
  const url = URL.createObjectURL(blob);
  Object.assign(document.createElement('a'), { href: url, download: poster.fileName }).click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
