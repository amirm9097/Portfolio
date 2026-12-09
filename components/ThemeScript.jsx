const script = `
(function () {
  try {
    var saved = localStorage.getItem("portfolio-theme");
    document.documentElement.dataset.theme =
      saved === "light" ? "light" : "dark";
  } catch (error) {
    document.documentElement.dataset.theme = "dark";
  }
})();
`;

export default function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
