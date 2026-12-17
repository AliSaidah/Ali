# python3 recorte.py -> assets/brenda-recorte.png (tira o fundo liso do retrato e some com o notebook embaixo)
from PIL import Image, ImageFilter
import numpy as np
im = np.asarray(Image.open('assets/brenda.jpg').convert('RGB')).astype(float)
bg = np.array([76, 105, 113.])
d = np.sqrt(((im - bg) ** 2).sum(-1))
A = Image.fromarray((np.clip((d - 24) / 24, 0, 1) * 255).astype('uint8')).filter(ImageFilter.MedianFilter(3)).filter(ImageFilter.GaussianBlur(.6))
a = np.asarray(A).astype(float) / 255
fg = (im - (1 - a[..., None]) * bg) / np.maximum(a[..., None], 0.05)
fg = np.where(a[..., None] > 0.05, np.clip(fg, 0, 255), im)
H, W = a.shape
yy, xx = np.mgrid[0:H, 0:W]
t = np.clip((0.72 - yy / H) / (0.72 - 0.55), 0, 1)
fy = t * t * (3 - 2 * t)
fx = np.where(yy / H > 0.42, np.clip((W - 1 - xx) / 60, 0, 1), 1)
fl = np.clip(1 - np.clip((0.22 - xx / W) / 0.12, 0, 1) * np.clip((yy / H - 0.48) / 0.08, 0, 1), 0, 1)  # canto do notebook
a = a * fy * fx * fl
Image.fromarray(np.dstack([fg, a * 255]).astype('uint8'), 'RGBA').save('assets/brenda-recorte.png')
