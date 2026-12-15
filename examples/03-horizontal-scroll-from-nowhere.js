const width = document.documentElement.clientWidth;

document.querySelectorAll('*').forEach((el) => {
  if (el.getBoundingClientRect().right > width + 1) console.log(el);
});
