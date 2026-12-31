// Draws the projects listed in projects.js. You shouldn't need to edit this file.
(function () {
  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  for (const project of projects) {
    const links = project.links || [];
    const item = el("article", project.image ? "feature" : "split row");

    if (project.image) {
      const img = el("img");
      img.src = project.image;
      img.alt = project.alt || "";
      img.width = 1440;
      img.height = 900;
      item.append(img);
    }

    const heading = el("h3", "", project.title);
    const body = el("div", "body");
    if (project.image) body.append(heading);
    else item.append(heading);

    body.append(el("p", "", project.text));
    if (project.tools) body.append(el("p", "tools", project.tools));

    if (links.length) {
      const list = el("p", "links");
      for (const link of links) {
        const a = el("a", "", link.label);
        a.href = link.url;
        list.append(a);
      }
      body.append(list);
    }

    item.append(body);
    document.getElementById(project.image ? "featured" : "more").append(item);
  }
})();
