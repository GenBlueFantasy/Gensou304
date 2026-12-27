/* Phần dùng chung cho trang chủ và trang chi tiết. Nội dung nằm ở videos.js, không cần sửa file này. */

const el = (tag, text, cls) => {
  const n = document.createElement(tag);
  if (text) n.textContent = text;
  if (cls) n.className = cls;
  return n;
};

const thumb = (id, size) => {
  const img = el("img");
  img.alt = "";
  img.src = "https://i.ytimg.com/vi/" + id + "/" + size + ".jpg";
  return img;
};

const showDate = d => d.split("-").reverse().join("/");

/*
  Mỗi sản phẩm là một ô ở trang chủ: một series, hoặc một video lẻ.
  videos xếp từ mới đến cũ, và PRODUCTS xếp theo video mới nhất của từng sản phẩm.
*/
const PRODUCTS = (() => {
  const groups = new Map();
  [...VIDEOS].sort((a, b) => b.date.localeCompare(a.date)).forEach(v => {
    const key = v.series ? "series:" + v.series : v.id;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(v);
  });
  return [...groups.values()].map(videos => {
    const cover = videos.find(v => v.cover) || videos[0];
    return { videos, cover, name: videos.length > 1 ? cover.series : cover.title, date: videos[0].date };
  });
})();

document.getElementById("name").textContent = PROFILE.name;
const chibi = size => {
  const img = el("img", "", "chibi");
  img.alt = "";
  img.width = img.height = size;
  img.src = "chibi.png";
  return img;
};
document.getElementById("foot").append(chibi(64), "© " + PROFILE.name);
