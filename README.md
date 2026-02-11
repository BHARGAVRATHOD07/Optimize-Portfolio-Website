# Bhargav Rathod Portfolio

A modern, responsive portfolio website built with HTML, CSS, and JavaScript.

## Features

- 🌙 Dark/Light Theme Toggle
- 📱 Fully Responsive Design
- ✨ Smooth Animations & Transitions
- 📝 Contact Form
- 🔝 Scroll to Top Button
- 🎯 SEO Optimized with Structured Data
- 🚀 Performance Optimized

## Image Optimization

The current `photo.jpg` is 324KB. For better performance, consider:

1. **Convert to WebP format** - Can reduce file size by 25-35%
2. **Resize to appropriate dimensions** - 400x400px is sufficient for display
3. **Compress with tools like:**
   - [Squoosh](https://squoosh.app/)
   - [TinyPNG](https://tinypng.com/)
   - [ImageOptim](https://imageoptim.com/)

**Recommended command for WebP conversion:**
```bash
# Using cwebp (part of webp package)
cwebp -q 80 photo.jpg -o photo.webp
```

Then update the HTML to use:
```html
<picture>
  <source srcset="photo.webp" type="image/webp">
  <img src="photo.jpg" alt="Bhargav Rathod" class="hero-photo">
</picture>
```

## Deployment

This portfolio is ready to deploy on:
- GitHub Pages
- Netlify
- Vercel
- Any static hosting service

## Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS variables
- **JavaScript** - Interactivity and animations
- **Inter Font** - Clean typography

## Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## License

© 2026 Bhargav Rathod. All rights reserved.
