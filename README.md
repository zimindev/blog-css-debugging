# Debugging CSS: 8 Common Problems and How to Fix Them 🐞

![Debugging CSS: 8 Common Problems and How to Fix Them](cover.png)

> Why a style does not apply, where horizontal scroll comes from, why z-index or height: 100% fails, and how DevTools helps.

📖 Read on the blog: [blog.zimin.dev/debugging-css-common-problems-and-how-to-fix-them](https://blog.zimin.dev/debugging-css-common-problems-and-how-to-fix-them/)

▶️ Live demo: [zimindev.github.io/blog-css-debugging](https://zimindev.github.io/blog-css-debugging/)

Hi, friends! CSS does not show errors: something simply does not work, and you have to guess why. Here are eight problems I see most often, with solutions.

## 1. The style is not applied

Right-click the element and choose Inspect. In the Styles panel look for your rule:

- **It is not there**: a typo in the selector, or the file did not load (check the Network tab).
- **It is crossed out**: a stronger or later rule won.
- **There is a warning sign**: an error in the property name or value.
- **Everything is right, but the page is old**: it is the cache. Press `Ctrl+Shift+R`.

## 2. Horizontal scroll from nowhere

Outline all elements, and you will see the culprit. Unlike `border`, `outline` does not change sizes:

```html
<div class="page debug">
  <header>Header</header>
  <main>
    <p>Text</p>
    <div class="too-wide">I am wider than my parent</div>
  </main>
</div>
```

```css
.debug * { outline: 2px solid #ff7b72; }

.page     { padding: 16px; overflow-x: auto; border: 2px solid #30363d; }
.too-wide { width: 130%; background: #da363355; }
```

Or let the console find it:

```javascript
const width = document.documentElement.clientWidth;

document.querySelectorAll('*').forEach((el) => {
  if (el.getBoundingClientRect().right > width + 1) console.log(el);
});
```

## 3. 100vw gives a scrollbar

`100vw` includes the width of a classic scrollbar. For a full-width block use `width: 100%`.

## 4. height: 100% does nothing

The percentage is taken from the height of the parent, and the parent has no height set. It is easier like this:

```css
.page { min-height: 100dvh; }
```

## 5. z-index does not help

The element lives in a stacking context of its parent. A context is created by `transform`, `opacity` below 1, `filter` and others, not only by `z-index`. Change the `z-index` of the parent or move the element higher in the HTML.

## 6. Long text breaks a flex container

By default a flex item does not shrink below the size of its content:

```css
.item {
  min-width: 0;
  overflow-wrap: anywhere;
}
```

## 7. The margin "fell out" of the parent

The top margin of the first child collapsed with the margin of the parent. Create a new formatting context:

```css
.parent { display: flow-root; }
```

## 8. The hover menu disappears too soon

There is a gap between the button and the menu. Replace the `margin` of the menu with `padding`, and the cursor will not leave the element.

## Three handy DevTools features

- The `:hov` button turns on `:hover` and `:focus` without the mouse.
- The Computed tab shows the final value and where it came from.
- The `flex` and `grid` badges next to elements draw the layout lines over the page.

Read more: [CSS features in Chrome DevTools](https://developer.chrome.com/docs/devtools/css).

## Code examples

The demo is in `index.html` and `style.css`. All snippets from the article as separate files:

- [01-horizontal-scroll-from-nowhere.html](examples/01-horizontal-scroll-from-nowhere.html)
- [02-horizontal-scroll-from-nowhere.css](examples/02-horizontal-scroll-from-nowhere.css)
- [03-horizontal-scroll-from-nowhere.js](examples/03-horizontal-scroll-from-nowhere.js)
- [04-height-100-does-nothing.css](examples/04-height-100-does-nothing.css)
- [05-long-text-breaks-a-flex-container.css](examples/05-long-text-breaks-a-flex-container.css)
- [06-the-margin-fell-out-of-the-parent.css](examples/06-the-margin-fell-out-of-the-parent.css)

---

Author: [Sasha Zimin](https://zimin.dev) · Blog: [blog.zimin.dev](https://blog.zimin.dev)
