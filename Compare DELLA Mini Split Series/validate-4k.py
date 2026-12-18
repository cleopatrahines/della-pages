"""Validate the eight scene files and export unscaled PNG crops for visual review."""
import argparse
import json
from pathlib import Path

from PIL import Image


# Coordinates are normalized to each scene. Each crop is copied at source resolution.
SCENES = {
    'v4-hero-desktop-4k.webp': ((3840, 2160), {'hardware': (.60, .18, .78, .30), 'stone-linen': (.62, .66, .82, .87)}),
    'v4-hero-mobile-4k.webp': ((2160, 1944), {'hardware': (.28, .015, .58, .18), 'stone-linen': (.27, .72, .66, .95)}),
    'v4-bento-cloudair-bedroom-4k.webp': ((3840, 2160), {'hardware': (.41, .19, .64, .35), 'textile': (.38, .68, .59, .87)}),
    'v4-bento-open-living-4k.webp': ((3840, 2160), {'hardware': (.57, .25, .70, .35), 'material': (.38, .68, .56, .87)}),
    'v4-bento-winter-4k.webp': ((3840, 2160), {'hardware': (.10, .28, .41, .69), 'snow-wood': (.04, .68, .23, .92)}),
    'v4-bento-multizone-4k.webp': ((3840, 2160), {'hardware-left': (.18, .14, .34, .25), 'hardware-right': (.74, .27, .84, .36), 'material': (.16, .59, .37, .79)}),
    'v4-bento-umbra-4k.webp': ((3840, 2160), {'hardware': (.43, .16, .64, .31), 'material': (.69, .60, .90, .82)}),
    'v4-cta-closing-4k.webp': ((3840, 2160), {'hardware': (.69, .19, .87, .33), 'textile-light': (.63, .57, .83, .77)}),
}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--project', type=Path, default=Path(__file__).resolve().parent)
    args = parser.parse_args()
    project = args.project.resolve()
    output = project / 'preview' / 'v4-4k-details'
    output.mkdir(parents=True, exist_ok=True)
    report = []
    for filename, (expected, regions) in SCENES.items():
        path = project / 'assets' / filename
        result = {'file': filename, 'expected': list(expected), 'valid': False}
        try:
            with Image.open(path) as image:
                image.load()
                result.update(format=image.format, dimensions=list(image.size), bytes=path.stat().st_size)
                result['valid'] = image.format == 'WEBP' and image.size == expected
                result['detail_crops'] = []
                if result['valid']:
                    for label, region in regions.items():
                        box = tuple(round(ratio * dimension) for ratio, dimension in zip(region, (*expected, *expected)))
                        crop = image.crop(box)
                        crop_name = f'{path.stem}-{label}.png'
                        crop.save(output / crop_name)
                        result['detail_crops'].append({'file': crop_name, 'bounds_px': box, 'dimensions': crop.size})
        except (OSError, ValueError) as error:
            result['error'] = str(error)
        report.append(result)
        print(f"{'PASS' if result['valid'] else 'FAIL'} {filename} {result.get('dimensions', '')} {result.get('bytes', 0):,} bytes")
    payload = {'all_pass': all(item['valid'] for item in report), 'files': report}
    (output / 'validation.json').write_text(json.dumps(payload, indent=2), encoding='utf-8')
    if not payload['all_pass']:
        raise SystemExit(1)


if __name__ == '__main__':
    main()
