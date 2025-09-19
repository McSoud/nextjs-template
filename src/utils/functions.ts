export function scrollToId(id: string) {
  const section = document.getElementById(id);
  if (section) section.scrollIntoView();
}
