(() => {
'use strict';
const boot = JSON.parse(document.getElementById('studio-data').textContent);
const $ = id => document.getElementById(id);
const frame = $('preview');
const csrf = document.querySelector('meta[name=csrf-token]').content;
const labels = {name:'الاسم',logo:'اللوجو',city:'المدينة',title:'العنوان',text:'النص',slug:'الرابط المختصر (إنجليزي)',icon:'الأيقونة',color:'اللون',tagline:'الوصف المختصر',about:'نبذة (الفوتر)',features:'المزايا',links:'الروابط (الفارغ لا يظهر)',appStore:'App Store',googlePlay:'Google Play',website:'الموقع',web:'معاينة الموقع',live:'معاينة مباشرة',pan:'تحريك الصفحة تلقائيًا',screens:'الصور',phone:'معاينة الموبايل',label:'اسم التبويب',email:'البريد الإلكتروني (الفوتر)',tel:'الهاتف (الفوتر)',social:'روابط التواصل (الفارغ لا يظهر)',instagram:'إنستجرام',facebook:'فيسبوك',x:'X (تويتر)',linkedin:'لينكدإن',tiktok:'تيك توك',youtube:'يوتيوب',whatsapp:'واتساب',privacy:'سياسة الخصوصية (الفوتر)'};
// MySQL does not keep the order of JSON keys, so fields follow the order of `labels`
const order = Object.keys(labels);
const keysOf = value => Object.keys(value).sort((a, b) => order.indexOf(a) - order.indexOf(b));
const both = make => ({ar: make(), en: make()});
const blankFeature = () => ({title: both(() => ''), text: both(() => '')});
const blankProject = () => ({slug:'project-' + Date.now().toString(36),name:{ar:'مشروع جديد',en:'New project'},logo:'/logo-646.png',icon:'',color:'#8a1538',tagline:both(() => ''),about:both(() => ''),features:[],links:{appStore:both(() => ''),googlePlay:both(() => ''),website:both(() => '')},web:{live:both(() => false),pan:false,screens:both(() => [])},phone:{label:{ar:'على الموبايل',en:'On mobile'},screens:both(() => [])}});

let site = structuredClone(boot.site), version = boot.version, language = 'ar', selected = 'hero';
let saved = JSON.stringify(site), last = saved, history = [], saving = false, ready = false, media = [], mediaPath = null;

const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text !== undefined) n.textContent = text; return n; };
const button = (text, click, cls = '') => { const b = el('button', cls, text); b.type = 'button'; b.addEventListener('click', click); return b; };
const toast = message => { $('toast').textContent = message; $('toast').classList.add('visible'); clearTimeout(toast.timer); toast.timer = setTimeout(() => $('toast').classList.remove('visible'), 5000); };
const at = path => path.reduce((value, key) => value?.[key], site);
const thumb = src => src.startsWith('/') && !src.startsWith('/storage/') ? '/preview' + src : src;
const send = message => { if (ready) frame.contentWindow.postMessage(message, location.origin); };
const sync = () => send({type:'cms:state', site});
const dirty = () => JSON.stringify(site) !== saved;
const status = () => { $('save-status').textContent = dirty() ? 'تعديلات غير محفوظة' : 'كل التعديلات محفوظة'; };

// The selection is a path in the content: "company", "hero" or "projects.0"
const parts = () => ['company', 'hero', ...site.projects.map((_, i) => 'projects.' + i)];
const projectOf = part => part.startsWith('projects.') ? site.projects[Number(part.split('.')[1])] : null;
const title = part => part === 'company' ? 'الشركة (الهيدر والفوتر)' : part === 'hero' ? 'الواجهة الرئيسية' : projectOf(part).name[language] || projectOf(part).slug;
const fromPreview = part => { const i = site.projects.findIndex(p => p.slug === part); return i >= 0 ? 'projects.' + i : part; };

function changed() {
  history.push(last); if (history.length > 50) history.shift();
  last = JSON.stringify(site);
  status(); sync();
}
function set(path, value) { at(path.slice(0, -1))[path.at(-1)] = value; changed(); }
function redraw() { if (!parts().includes(selected)) selected = 'hero'; drawSections(); drawFields(); }
function move(list, from, to) { if (to < 0 || to >= list.length) return false; [list[from], list[to]] = [list[to], list[from]]; changed(); return true; }

function drawSections() {
  $('sections').replaceChildren(...parts().map(part => {
    const row = el('div', 'section-row' + (selected === part ? ' active' : ''));
    const choose = button('', () => select(part, true));
    choose.append(el('span', 'section-icon', '▧'), document.createTextNode(title(part)));
    row.append(choose);
    if (projectOf(part)) {
      const i = Number(part.split('.')[1]);
      const shift = to => { if (move(site.projects, i, to)) { selected = 'projects.' + to; redraw(); } };
      const remove = () => { if (!confirm(`حذف مشروع «${title(part)}»؟`)) return; site.projects.splice(i, 1); changed(); redraw(); };
      for (const [text, name, click] of [['↑', 'أعلى', () => shift(i - 1)], ['↓', 'أسفل', () => shift(i + 1)], ['✕', 'حذف', remove]]) {
        const b = button(text, click, 'eye'); b.title = name; b.setAttribute('aria-label', name); row.append(b);
      }
    }
    return row;
  }));
}
function select(part, scroll = false) {
  selected = part; redraw();
  document.querySelector('.inspector').classList.add('open');
  if (scroll) send({type:'cms:scroll', part: projectOf(part)?.slug ?? part});
}

function drawFields() {
  $('section-title').textContent = title(selected);
  const fields = $('fields'); fields.replaceChildren();
  const root = selected.split('.');
  for (const key of keysOf(at(root))) field([...root, key], key, fields);
}
function field(path, key, parent) {
  const value = at(path);
  if (value && typeof value === 'object' && !Array.isArray(value) && 'ar' in value) return field([...path, language], key, parent);
  const lines = path[0] === 'hero' && key === 'title';
  if (value && typeof value === 'object' && !lines) {
    const group = el('details', 'field-group'); group.open = true;
    group.append(el('summary', '', labels[key] || key));
    if (Array.isArray(value)) {
      value.forEach((item, i) => {
        const box = el('div', 'field-group'), tools = el('div', 'list-tools');
        const shift = to => { if (move(value, i, to)) drawFields(); };
        tools.append(button('↑', () => shift(i - 1)), button('↓', () => shift(i + 1)), button('حذف', () => { value.splice(i, 1); changed(); drawFields(); }));
        box.append(tools);
        if (typeof item === 'string') field([...path, i], 'screen', box);
        else for (const k of keysOf(item)) field([...path, i, k], k, box);
        group.append(box);
      });
      group.append(button('+ إضافة عنصر', () => {
        if (key === 'screens') return openMedia([...path, value.length]);
        value.push(blankFeature()); changed(); drawFields();
      }, 'add-item'));
    } else for (const k of keysOf(value)) field([...path, k], k, group);
    return parent.append(group);
  }

  const label = el('label', 'field'); label.dataset.path = path.join('.');
  const heading = el('span', '', key === 'screen' ? 'الصورة' : labels[key] || key);
  if (path.includes(language)) heading.append(el('small', 'locale', language.toUpperCase()));
  label.append(heading);
  if (['logo', 'icon', 'screen'].includes(key)) {
    if (value) { const img = el('img', 'field-preview'); img.src = thumb(value); img.alt = ''; label.append(img); }
    label.append(button('▧ اختيار / استبدال الصورة', () => openMedia(path), 'image-choose'));
    return parent.append(label);
  }
  const long = lines || ['text', 'about', 'tagline', 'privacy'].includes(key);
  const input = el(long ? 'textarea' : 'input');
  if (long) input.rows = key === 'privacy' ? 12 : key === 'about' ? 6 : 3;
  if (typeof value === 'boolean') { input.type = 'checkbox'; input.checked = value; }
  else { input.value = lines ? value.join('\n') : value ?? ''; input.dir = path.includes('links') || path.includes('social') || ['slug', 'color', 'email', 'tel'].includes(key) ? 'ltr' : 'auto'; }
  const commit = () => {
    set(path, input.type === 'checkbox' ? input.checked : lines ? input.value.split('\n') : input.value);
    if (key === 'name') { drawSections(); $('section-title').textContent = title(selected); }
  };
  input.addEventListener('input', commit);
  label.append(input);
  if (key === 'color') {
    const picker = el('input'); picker.type = 'color'; picker.value = value; picker.setAttribute('aria-label', 'اختيار اللون');
    picker.addEventListener('input', () => { input.value = picker.value; commit(); }); label.append(picker);
  }
  parent.append(label);
}
function reveal(path) {
  let target; for (let n = path.length; n && !target; n--) target = $('fields').querySelector(`[data-path="${path.slice(0, n).join('.')}"]`);
  if (!target) return;
  target.scrollIntoView({block:'center', behavior:'smooth'});
  target.classList.add('field-flash'); target.querySelector('input,textarea,button')?.focus();
}
function find(part, needle) {
  const clean = text => text.replace(/\s+/g, ' ').trim();
  let found = null;
  (function visit(value, path) {
    if (found || value == null) return;
    if (typeof value === 'string' ? clean(value) === clean(needle) : Array.isArray(value) && value.length && value.every(x => typeof x === 'string') && clean(value.join(' ')) === clean(needle)) { found = path; return; }
    if (typeof value === 'object') for (const key of Object.keys(value)) if (key !== (language === 'ar' ? 'en' : 'ar')) visit(value[key], [...path, key]);
  })(at(part.split('.')), part.split('.'));
  return found;
}

async function openMedia(path = null) {
  mediaPath = path; $('media-dialog').showModal();
  try { await loadMedia(); } catch { $('media-status').textContent = 'تعذر تحميل الصور'; }
}
async function loadMedia() {
  const response = await fetch(boot.media, {headers:{Accept:'application/json'}});
  if (!response.ok) throw new Error();
  media = await response.json(); drawMedia();
}
function drawMedia() {
  const search = $('media-search').value.toLowerCase();
  $('media-grid').replaceChildren(...media.filter(item => item.src.toLowerCase().includes(search) || item.name.toLowerCase().includes(search)).map(item => {
    const card = button('', () => choose(item.src)), img = el('img');
    img.src = thumb(item.src); img.alt = ''; img.loading = 'lazy';
    card.append(img, document.createTextNode(item.name)); return card;
  }));
}
function choose(src) {
  if (!mediaPath) return;
  set(mediaPath, src); drawFields(); $('media-dialog').close();
}

async function save(action) {
  if (saving) return;
  if (action === 'save' && !dirty()) return toast('كل التعديلات محفوظة');
  saving = true; $('save').disabled = $('publish').disabled = true; $('save-status').textContent = 'جاري الحفظ…';
  const snapshot = JSON.stringify(site);
  try {
    const response = await fetch(boot.save, {method:'POST', headers:{'Content-Type':'application/json', Accept:'application/json', 'X-CSRF-TOKEN':csrf}, body:JSON.stringify({action, version, draft:site})});
    const result = await response.json();
    if (response.status === 422) {
      // go to the first field that needs fixing, in the language it belongs to
      const path = Object.keys(result.errors)[0].split('.').slice(1);
      const lang = path.find(x => x === 'ar' || x === 'en'); if (lang && lang !== language) setLanguage(lang);
      const part = path[0] === 'projects' && path[1] ? `projects.${path[1]}` : path[0];
      if (parts().includes(part)) { select(part, true); reveal(path); }
      throw new Error('الحقل المحدد مطلوب أو قيمته غير صحيحة');
    }
    if (!response.ok) throw new Error(result.message || 'تعذر الحفظ');
    version = result.version; saved = snapshot; status(); toast(result.message);
  } catch (error) { $('save-status').textContent = 'التعديلات لم تُحفظ'; toast(error.message); }
  finally { saving = false; $('save').disabled = $('publish').disabled = false; }
}
function undo() { const previous = history.pop(); if (!previous) return; site = JSON.parse(previous); last = previous; redraw(); status(); sync(); }
function setLanguage(next) {
  language = next; $('language').textContent = language === 'ar' ? 'العربية ▾' : 'English ▾';
  ready = false; frame.src = boot.preview + '?lang=' + language; redraw();
}

window.addEventListener('message', event => {
  if (event.origin !== location.origin || event.source !== frame.contentWindow) return;
  const {type, part, value} = event.data;
  if (type === 'cms:ready') { ready = true; sync(); }
  if (type === 'cms:select' && fromPreview(part) !== selected && parts().includes(fromPreview(part))) select(fromPreview(part));
  if (type === 'cms:find') {
    const path = [fromPreview(part), ...parts()].map(p => find(p, value)).find(Boolean);
    if (!path) return toast('اختر الحقل من خصائص القسم');
    select(path[0] === 'projects' ? `projects.${path[1]}` : path[0]); reveal(path);
  }
});

let deviceWidth = 1440;
function fitPreview() {
  const shell = $('frame-shell'), available = document.querySelector('.canvas').clientWidth - 44;
  const width = Math.min(deviceWidth, Math.max(200, available)), scale = width / deviceWidth;
  shell.style.width = width + 'px';
  Object.assign(frame.style, {width:deviceWidth + 'px', height:shell.clientHeight / scale + 'px', transform:`scale(${scale})`, transformOrigin:'top left'});
}
document.querySelectorAll('[data-width]').forEach(b => b.onclick = () => {
  document.querySelector('[data-width].active').classList.remove('active'); b.classList.add('active');
  deviceWidth = Number(b.dataset.width); $('viewport-label').textContent = b.title; fitPreview();
});
new ResizeObserver(fitPreview).observe(document.querySelector('.canvas'));

$('save').onclick = () => save('save'); $('publish').onclick = () => save('publish'); $('undo').onclick = undo;
$('language').onclick = () => setLanguage(language === 'ar' ? 'en' : 'ar');
$('add-project').onclick = () => { site.projects.push(blankProject()); changed(); select('projects.' + (site.projects.length - 1)); };
$('open-media').onclick = () => openMedia(); $('close-media').onclick = () => $('media-dialog').close(); $('media-search').oninput = drawMedia;
$('open-history').onclick = () => $('history-dialog').showModal(); $('close-history').onclick = () => $('history-dialog').close();
$('upload-image').onchange = async event => {
  const file = event.target.files[0]; if (!file) return;
  const form = new FormData(); form.append('image', file); $('media-status').textContent = 'جاري رفع الصورة…';
  try {
    const response = await fetch(boot.media, {method:'POST', body:form, headers:{Accept:'application/json', 'X-CSRF-TOKEN':csrf}});
    const result = await response.json();
    if (!response.ok) throw new Error(response.status === 422 ? 'الصورة يجب أن تكون JPG أو PNG أو WEBP أو GIF حتى 10 MB' : 'تعذر الرفع');
    await loadMedia(); $('media-status').textContent = 'تم رفع الصورة'; choose(result.src);
  } catch (error) { $('media-status').textContent = error.message; }
  finally { event.target.value = ''; }
};
window.addEventListener('beforeunload', e => { if (dirty()) { e.preventDefault(); e.returnValue = ''; } });
window.addEventListener('keydown', e => {
  if (!(e.ctrlKey || e.metaKey)) return;
  if (e.key === 's') { e.preventDefault(); save('save'); }
  if (e.key === 'z' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) { e.preventDefault(); undo(); }
});
redraw();
})();
