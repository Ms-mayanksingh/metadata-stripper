# Metadata Stripper

A small web app that removes hidden metadata (EXIF) from JPEG and PNG images. Everything runs in your browser. Your images are never uploaded anywhere.

Photos taken with a phone often carry hidden details such as the camera model, the date and time, and sometimes the GPS location. This tool shows you what is hidden in a photo and gives you a clean copy without it.

## Features

- Choose an image with the file picker, or drag and drop it onto the drop zone
- Accepts JPEG and PNG only; any other file type shows an error message
- Shows the file name, type and size
- Shows an image preview and its dimensions (width x height)
- Reads and lists all EXIF metadata found in the image (or says "No metadata found")
- Strips the metadata with one click of the **Strip metadata** button
- Shows a before/after file size comparison, with the percentage change
- Downloads the clean image as `cleaned_<original name>`

## How it works

Metadata lives in the image file, not in the pixels. The app uses this to remove it:

1. The image is drawn onto an HTML5 `<canvas>`. The canvas only keeps pixels, so the metadata is not copied.
2. `canvas.toBlob()` turns the canvas back into a new image file (JPEG quality `0.92`, or PNG).
3. The new file is offered for download through a temporary object URL.

The metadata is read with the [exifr](https://github.com/MikeKovarik/exifr) library, which is loaded from a CDN.

## Run it

No install or build step is needed.

1. Download or clone this repository.
2. Open `index.html` in a browser.

The page loads exifr from `cdn.jsdelivr.net`, so you need an internet connection the first time you open it.

## Project structure

```
.
├── index.html   # page layout
├── style.css    # styling
├── app.js       # all the logic
└── README.md
```

## Tech used

- HTML, CSS and plain JavaScript (no framework, no build tools)
- Browser APIs: File, Drag and Drop, Canvas, Blob, `URL.createObjectURL`
- [exifr](https://github.com/MikeKovarik/exifr) (full bundle) for reading EXIF data

## Things to know

- **JPEG files are re-encoded.** Drawing to a canvas and saving again is lossy, so a JPEG may look very slightly different and its file size will usually change (often smaller).
- **Color profiles are lost.** Embedded ICC color profiles are not kept by the canvas, so colors can shift a little in some images.
- **The preview of metadata shows the original file only.** To check a result, drop the downloaded `cleaned_` file back into the app. It should say "No metadata found".
- Only the first file is used if you select or drop several.

## Possible improvements

- Compression quality slider and max width/height resizing
- Convert to WebP
- Process many images at once and download them as a single `.zip`
- Nicer formatting for unusual EXIF values (dates, arrays)

