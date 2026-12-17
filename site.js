const banner = document.querySelector('.hero-banner');
if (banner) {
  const restorePhoto = () => {
    const backup = document.querySelector('#banner-backup');
    banner.classList.add('original-photo');
    banner.alt = '秋林前的猎人背影。因户外而生，为热爱而造。From the Wild. For the Wild.';
    banner.src = backup ? backup.content.textContent.trim() : 'assets/huntpro-banner.jpg';
  };
  if (banner.complete) {
    if (!banner.naturalWidth) restorePhoto();
  } else {
    banner.addEventListener('error', restorePhoto, { once: true });
  }
}

const pages = {
  titan: {
    specs: [
      ['外形尺寸', '高 90 × 宽 27 厘米'],
      ['裸弓净重', '3.8 磅（约 3.45 斤）'],
      ['轴距', '30 英寸'],
      ['弓档', '6 英寸'],
      ['弓身材质', '6061 航空铝'],
      ['轮组材质', '7075 航空铝'],
      ['弓弦', '美国进口 X99 弓弦'],
      ['弓片', '国产层压弓片'],
      ['瞄具系统', '热瞄与机械瞄具'],
      ['结构', '弓身一体式热瞄支架、磁吸背带设计'],
      ['携行设计', '第二代磁吸快拆背带，海报所示为样品'],
    ],
    label: 'COMPOUND BOWS / 新一代',
    title: '泰坦',
    photos: {
      整弓实拍: [
        { file: 'titan-main', caption: '林间整弓', width: 533, height: 760 },
        { file: 'titan-woods', caption: '户外持弓正面', width: 339, height: 760 },
      ],
      双瞄具外观: [
        { file: 'titan-detail', caption: '双瞄具背面', width: 493, height: 760 },
        { file: 'titan-front-optics', caption: '双瞄具正面', width: 457, height: 760 },
      ],
      侧面轮廓: [
        { file: 'titan-profile', caption: '整弓侧面线条', width: 296, height: 760 },
        { file: 'titan-carry', caption: '横向携行侧影', width: 720, height: 478 },
      ],
    },
    description: '泰坦是狩猎家新一代复合弓，搭载由热瞄与机械瞄具组成的双瞄具系统。',
  },
  origin: {
    specs: [
      ['外形尺寸', '75 × 28.8 × 7.9 厘米'],
      ['裸弓净重', '约 3.7 磅'],
      ['轴距', '23.5 英寸（图示约 59.5 厘米）'],
      ['弓身长度', '55.5 厘米'],
      ['弓档', '5.7 英寸'],
      ['弓身材质', '6061 铝合金'],
      ['轮组材质', '7075 铝合金'],
      ['弓把工艺', 'CNC 一体成型'],
      ['弓身外观', '流线型圆润轮廓'],
      ['配色', '钛灰色、真树迷彩、磨砂黑'],
      ['瞄具系统', '针瞄与热瞄'],
      ['标配', '快拆式背带系统、标准 Picatinny 手电导轨（不含手电）'],
    ],
    label: 'COMPOUND BOWS / 初代',
    title: '起源',
    photos: {
      整弓实拍: [
        { file: 'origin-main', caption: '雪林整弓', width: 423, height: 760 },
        { file: 'origin-detail', caption: '白底双角度', width: 350, height: 354 },
        { file: 'origin-2205', caption: '携行实拍', width: 431, height: 760 },
        { file: 'origin-winter', caption: '雪地正面', width: 568, height: 604 },
      ],
      双瞄具外观: [
        { file: 'origin-optics', caption: '瞄具组合近景', width: 720, height: 243 },
        { file: 'origin-snow-optics', caption: '雪林中的瞄具', width: 720, height: 666 },
        { file: 'origin-2207', caption: '手持视角', width: 431, height: 760 },
      ],
      侧面轮廓: [
        { file: 'origin-profile', caption: '整弓侧面线条', width: 441, height: 760 },
        { file: 'origin-finishes', caption: '三款配色并列', width: 720, height: 632 },
        { file: 'origin-2194', caption: '弓身下部轮廓', width: 720, height: 493 },
      ],
    },
    description: '起源是狩猎家的初代复合弓，也是品牌复合弓产品线的起点。',
  },
  strap: {
    specs: [
      ['产品代际', '第二代'],
      ['结构', '磁吸快拆'],
      ['上一代结构', '卡扣式'],
      ['图示版本', '样品背带，量产版本以实物为准'],
    ],
    label: 'ACCESSORIES / 携行',
    title: '第二代磁吸背带',
    description: '狩猎家把背带锁扣融入整体设计，让装备在背负时自然下垂，减少向一端倾斜的感觉，长途步行时也能腾出双手。',
    poster: 'assets/huntpro-strap.jpg',
  },
  mount: {
    label: 'ACCESSORIES / 设计',
    title: '一体式微调热瞄支架',
    description: '设计团队在泰坦开发之初就把热瞄与针瞄纳入同一套外观设计。支架沿用弓身的镂空线条，黑色表面配有「狼队长」与「狩猎家」双标识。',
  },
  range: {
    label: 'ACCESSORIES / 户外测距',
    title: '多功能激光测距仪',
    description: '狩猎家自研的便携式测距仪集自动测距与角度换算于一身。迷彩机身搭配柔软的防滑握面，侧面设有挂绳孔和带防尘盖的 Type-C 充电口。',
    specs: [['握面', '柔软防滑材质'], ['充电接口', 'Type-C'], ['携行', '便携挂绳孔']],
  },
  record: {
    label: 'SUPPORT / 本地记录',
    title: '生成售后记录',
  },
};

const menu = document.querySelector('.menu');
menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', String(menu.getAttribute('aria-expanded') === 'false'));
});
document.querySelectorAll('.topbar a').forEach((link) => {
  link.addEventListener('click', () => menu.setAttribute('aria-expanded', 'false'));
});

const dialog = document.querySelector('#info-dialog');
const dialogBody = document.querySelector('#dialog-body');
dialog.querySelector('.close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
});

document.querySelectorAll('[data-dialog]').forEach((button) => {
  button.addEventListener('click', () => {
    const key = button.dataset.dialog;
    const page = pages[key];
    document.querySelector('#dialog-label').textContent = page.label;
    document.querySelector('#dialog-title').textContent = page.title;
    dialogBody.replaceChildren();
    if (key === 'record') {
      dialogBody.append(document.querySelector('#record-form').content.cloneNode(true));
      dialogBody.querySelector('form').addEventListener('submit', downloadRecord);
    } else {
      if (page.photos) dialogBody.append(createGallery(page.photos, page.title));
      const description = document.createElement('p');
      description.textContent = page.description;
      dialogBody.append(description);
      const photo = button.querySelector('.gear-photo img');
      if (photo) {
        const link = document.createElement('a');
        link.href = page.poster || photo.src;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.className = 'gear-original';
        const image = new Image();
        image.src = link.href;
        image.alt = page.title + '品牌原图';
        link.append(image, '查看原图 ↗');
        dialogBody.append(link);
      }
      if (page.specs) {
        const list = document.createElement('dl');
        list.className = 'spec-list';
        for (const [label, value] of page.specs) {
          const term = document.createElement('dt');
          const detail = document.createElement('dd');
          term.textContent = label;
          detail.textContent = value;
          list.append(term, detail);
        }
        dialogBody.append(list);
      }
      if (page.photos || page.note) {
        const note = document.createElement('small');
        note.textContent = page.note || '尺寸和重量来自品牌资料的人工测量，以实物为准。';
        dialogBody.append(note);
      }
    }
    dialog.showModal();
    dialog.scrollTop = 0;
  });
});

function createGallery(groups, model) {
  const gallery = document.createElement('div');
  gallery.className = 'photo-gallery';

  const controls = document.createElement('div');
  controls.className = 'photo-controls';
  controls.setAttribute('role', 'group');
  controls.setAttribute('aria-label', model + '照片分类');

  const grid = document.createElement('div');
  grid.id = 'product-photo-grid';
  grid.className = 'photo-grid';
  const buttons = new Map();

  function show(label) {
    for (const [name, button] of buttons) {
      button.setAttribute('aria-pressed', String(name === label));
    }
    const pictures = groups[label].map(photo => {
      const figure = document.createElement('figure');
      const link = document.createElement('a');
      link.href = 'assets/' + photo.file + '.jpg';
      link.target = '_blank';
      link.rel = 'noopener';
      link.setAttribute('aria-label', '放大查看' + model + ' · ' + photo.caption + '（新标签页）');

      const image = document.createElement('img');
      image.alt = model + ' · ' + photo.caption;
      image.width = photo.width;
      image.height = photo.height;
      image.decoding = 'async';
      image.src = 'assets/gallery/' + photo.file + '.webp';
      const caption = document.createElement('figcaption');
      caption.textContent = photo.caption;
      link.append(image);
      figure.append(link, caption);
      return figure;
    });
    grid.replaceChildren(...pictures);
  }

  for (const [label, photos] of Object.entries(groups)) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.setAttribute('aria-controls', grid.id);
    const count = document.createElement('small');
    count.textContent = photos.length;
    button.append(count);
    button.setAttribute('aria-label', label + '，' + photos.length + ' 张');
    button.addEventListener('click', () => show(label));
    controls.append(button);
    buttons.set(label, button);
  }
  gallery.append(controls, grid);
  show(Object.keys(groups)[0]);
  return gallery;
}

function downloadRecord(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const status = form.querySelector('.record-status');
  const data = new FormData(form);
  const description = data.get('description').trim();
  if (!description) {
    status.textContent = '请输入问题描述。';
    form.elements.description.focus();
    return;
  }
  const content = ['狩猎家 · 售后记录', '记录时间 ' + new Date().toLocaleString('zh-CN'),
    '产品型号 ' + data.get('model'), '', '问题描述', description].join('\n');
  const url = URL.createObjectURL(new Blob([content], { type: 'text/plain;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'huntpro-service-record.txt';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  status.textContent = '已生成下载文件。';
}

const track = document.querySelector('#case-track');
const carousel = track.closest('.case-carousel');
const controls = carousel.querySelector('.case-controls');
const rotation = controls.querySelector('[data-rotate]');
const position = controls.querySelector('.case-position');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const cards = Array.from(track.children);
let playing = !motion.matches;
let timer;
let inView = false;
const rotationDelay = 3600;

function columns() {
  return Number(getComputedStyle(track).getPropertyValue('--columns'));
}

function currentCard() {
  const stride = cards[1].offsetLeft - cards[0].offsetLeft;
  return Math.max(0, Math.min(cards.length - columns(), Math.round(track.scrollLeft / stride)));
}

function updatePosition() {
  const index = currentCard();
  position.textContent = (index + 1) + '–' + (index + columns()) + ' / ' + cards.length;
}

function changePage(direction, step = columns()) {
  const count = columns();
  const last = cards.length - count;
  const index = currentCard();
  let next = Math.max(0, Math.min(last, index + step * direction));
  if (direction > 0 && index === last) next = 0;
  if (direction < 0 && index === 0) next = last;
  track.scrollTo({ left: cards[next].offsetLeft - cards[0].offsetLeft,
    behavior: motion.matches ? 'instant' : 'smooth' });
}

function schedule() {
  clearTimeout(timer);
  rotation.textContent = playing ? '暂停轮播' : '开始轮播';
  if (playing && inView && !document.hidden) {
    timer = setTimeout(() => {
      changePage(1, 1);
      schedule();
    }, rotationDelay);
  }
}

rotation.addEventListener('click', () => {
  playing = !playing;
  schedule();
});
controls.querySelector('[data-prev]').addEventListener('click', () => {
  changePage(-1);
  schedule();
});
controls.querySelector('[data-next]').addEventListener('click', () => {
  changePage(1);
  schedule();
});
track.addEventListener('scroll', () => {
  updatePosition();
  schedule();
}, { passive: true });
track.addEventListener('focusin', (event) => {
  if (event.target.matches(':focus-visible')) {
    playing = false;
    schedule();
  }
});
document.addEventListener('visibilitychange', schedule);
motion.addEventListener('change', () => { playing = !motion.matches; schedule(); });
new ResizeObserver(updatePosition).observe(track);
new IntersectionObserver(([entry]) => {
  inView = entry.isIntersecting;
  schedule();
}).observe(carousel);
controls.hidden = false;
updatePosition();
schedule();

document.getElementById('wechat-copy').addEventListener('click', async () => {
  const account = document.getElementById('wechat-id');
  const status = document.querySelector('#wechat [role="status"]');
  try {
    await navigator.clipboard.writeText(account.textContent);
    status.textContent = '微信号已复制，请在微信「添加朋友」中粘贴搜索。';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(account);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    status.textContent = '请手动复制 huntpro，在微信「添加朋友」中搜索。';
  }
});

// Keep the section indicator and mobile navigation in sync with the page.
const header = document.querySelector('.header');
const destinations = [...header.querySelectorAll('nav a, .service')].map(link => ({
  link, section: document.querySelector(link.hash),
}));
let currentLink;
function updateNavigation() {
  const threshold = header.offsetHeight + Math.min(140, innerHeight * .18);
  const atBottom = scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  const active = destinations.filter(item => item.section.getBoundingClientRect().top <= threshold || atBottom).at(-1)?.link;
  if (active === currentLink) return;
  currentLink?.removeAttribute('aria-current');
  active?.setAttribute('aria-current', 'location');
  currentLink = active;
}
window.addEventListener('scroll', updateNavigation, {passive:true});
window.addEventListener('resize', updateNavigation);
updateNavigation();
function collapseMenu(event) {
  if (!header.contains(event.target)) menu.setAttribute('aria-expanded', 'false');
}
document.addEventListener('pointerdown', collapseMenu);
document.addEventListener('focusin', collapseMenu);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    menu.setAttribute('aria-expanded', 'false');
    menu.focus();
  }
});
document.querySelectorAll('a[href="#before-buy"]').forEach(link => {
  link.addEventListener('click', () => {
    document.querySelector('#before-buy').open = true;
  });
});
if (location.hash === '#before-buy') document.querySelector('#before-buy').open = true;
