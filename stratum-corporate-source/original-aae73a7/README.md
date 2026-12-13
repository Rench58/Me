# Mascot source

Local repository: 2026-10-05/3-x20/work/stratum-site
Commit: aae73a7816087195b527837bf2990d1cf33df03f
Original files are preserved unchanged here for comparison. Their brand-original.png is byte-identical to ../brand-original.png.

The active component keeps the original texture, SVG layers, ring/star keyframes, blink timings, black-background removal, and 145 ms pointer easing. Integration corrections: the fixed texture and ring/star layers exclude the eyes; the left-eye mask excludes a piece of the ring; gaze and blinking have separate nested groups. Gaze range is ±32 SVG units horizontally and ±12 vertically (previously ±9 and ±5). No new mascot image or pupils were drawn.

Local acceptance check: freeze the outer scene, ring, star and eyelid animation, move the real pointer left to right, and compare both eye transforms and screenshots. This diagnostic CSS is served only by the local preview server and is not part of the production site.
