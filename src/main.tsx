import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import * as bootstrap from 'bootstrap';
import './index.css';
import {PORTFOLIO_PLATES, type PhotoCategory, type PortfolioPlate} from './data/portfolio';

type FilterMode = 'all' | PhotoCategory;

let activeFilter: FilterMode = 'all';
let visiblePlates: PortfolioPlate[] = [...PORTFOLIO_PLATES];
let currentLightboxIndex = 0;

function getElement<T extends HTMLElement>(id: string): T {
  const el = document.getElementById(id);
  if (!el) {
    throw new Error(`Missing required element #${id}`);
  }
  return el as T;
}

function getFilteredPlates(filter: FilterMode): PortfolioPlate[] {
  if (filter === 'all') {
    return [...PORTFOLIO_PLATES];
  }
  return PORTFOLIO_PLATES.filter((plate) => plate.category === filter);
}

function getColAndAspectForFilter(
  plate: PortfolioPlate,
  filter: FilterMode,
  index: number,
): {colClass: string; aspectClass: string} {
  if (filter === 'all') {
    return {colClass: plate.colClassAll, aspectClass: plate.aspectClassAll};
  }
  if (filter === 'portrait') {
    return {
      colClass: 'col-12 col-md-6 col-lg-4',
      aspectClass: 'plate-aspect-portrait',
    };
  }
  // Landscapes: 2-up balanced first row, wide hero third plate
  if (index < 2) {
    return {
      colClass: 'col-12 col-lg-6',
      aspectClass: 'plate-aspect-landscape',
    };
  }
  return {
    colClass: 'col-12',
    aspectClass: 'plate-aspect-wide',
  };
}

function wireImageFallbackHandlers(root: ParentNode): void {
  const images = root.querySelectorAll<HTMLImageElement>('img.photo-img');
  images.forEach((img) => {
    img.addEventListener('error', () => {
      img.classList.add('is-broken');
    });
  });
}

function renderGallery(): void {
  const grid = getElement<HTMLDivElement>('galleryGrid');
  visiblePlates = getFilteredPlates(activeFilter);

  grid.innerHTML = '';

  if (visiblePlates.length === 0) {
    const emptyCol = document.createElement('div');
    emptyCol.className = 'col-12 py-5 text-center';
    emptyCol.innerHTML = `
      <p class="body-copy mb-3">No plates match this selection.</p>
      <button type="button" class="btn btn-accent btn-sm" id="resetFilterBtn">Show All Works</button>
    `;
    grid.appendChild(emptyCol);
    emptyCol.querySelector('#resetFilterBtn')?.addEventListener('click', () => {
      setFilter('all');
    });
    return;
  }

  visiblePlates.forEach((plate, index) => {
    const {colClass, aspectClass} = getColAndAspectForFilter(plate, activeFilter, index);
    const col = document.createElement('div');
    col.className = colClass;

    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'gallery-card-trigger';
    trigger.setAttribute('data-plate-id', plate.id);
    trigger.setAttribute('aria-label', `Inspect ${plate.title} (${plate.categoryLabel}) in lightbox`);

    trigger.innerHTML = `
      <div class="photo-frame ${aspectClass} w-100">
        <div class="photo-fallback" aria-hidden="true">
          <i class="bi bi-camera fs-2 mb-2"></i>
          <span>${plate.title}</span>
        </div>
        <img
          src="${plate.imageSrc}"
          alt="${plate.alt}"
          class="photo-img"
          loading="lazy"
          referrerpolicy="no-referrer"
        />
        <span class="inspect-badge" aria-hidden="true">
          <i class="bi bi-arrows-fullscreen"></i>
        </span>
      </div>
      <div class="pt-3">
        <div class="meta-line">
          <span>${plate.categoryLabel}</span>
          <span aria-hidden="true"> · </span>
          <span>${plate.location}</span>
          <span aria-hidden="true"> · </span>
          <span class="tabular-nums">${plate.year}</span>
        </div>
        <h3 class="plate-card-title">${plate.title}</h3>
        <div class="exif-mono tabular-nums">${plate.camera} · ${plate.exposure}</div>
      </div>
    `;

    trigger.addEventListener('click', () => openLightboxById(plate.id));
    col.appendChild(trigger);
    grid.appendChild(col);
  });

  wireImageFallbackHandlers(grid);
}

function setFilter(nextFilter: FilterMode): void {
  activeFilter = nextFilter;

  document.querySelectorAll<HTMLButtonElement>('[data-filter]').forEach((btn) => {
    const isMatch = btn.dataset.filter === nextFilter;
    btn.classList.toggle('active', isMatch);
    btn.setAttribute('aria-pressed', String(isMatch));
  });

  document.querySelectorAll<HTMLAnchorElement>('[data-nav-filter]').forEach((link) => {
    const isMatch = link.dataset.navFilter === nextFilter;
    link.classList.toggle('is-active', isMatch);
  });

  renderGallery();
}

function populatePlateSelect(): void {
  const select = getElement<HTMLSelectElement>('inquiryPlate');
  PORTFOLIO_PLATES.forEach((plate) => {
    const option = document.createElement('option');
    option.value = `${plate.plateNumber}. ${plate.title} (${plate.location})`;
    option.textContent = `Plate ${plate.plateNumber} — ${plate.title} (${plate.categoryLabel})`;
    select.appendChild(option);
  });
}

let lightboxInstance: bootstrap.Modal | null = null;

function renderLightboxPlate(): void {
  const pool = visiblePlates.length > 0 ? visiblePlates : PORTFOLIO_PLATES;
  const plate = pool[currentLightboxIndex] ?? pool[0];
  if (!plate) {
    return;
  }

  const indexLabel = `${String(currentLightboxIndex + 1).padStart(2, '0')} / ${String(pool.length).padStart(2, '0')}`;
  getElement<HTMLElement>('lightboxIndex').textContent = indexLabel;
  getElement<HTMLElement>('lightboxCategoryMeta').textContent = `${plate.categoryLabel} · Plate ${plate.plateNumber}`;
  getElement<HTMLElement>('lightboxLocationYear').textContent = `${plate.location} · ${plate.year}`;
  getElement<HTMLElement>('lightboxTitle').textContent = plate.title;
  getElement<HTMLElement>('lightboxStory').textContent = plate.story;
  getElement<HTMLElement>('lightboxCamera').textContent = plate.camera;
  getElement<HTMLElement>('lightboxLens').textContent = plate.lens;
  getElement<HTMLElement>('lightboxExposure').textContent = plate.exposure;
  getElement<HTMLElement>('lightboxEdition').textContent = plate.edition;

  const img = getElement<HTMLImageElement>('lightboxImage');
  img.classList.remove('is-broken');
  img.src = plate.imageSrc;
  img.alt = plate.alt;

  const inquireBtn = getElement<HTMLButtonElement>('lightboxInquireBtn');
  inquireBtn.dataset.plateValue = `${plate.plateNumber}. ${plate.title} (${plate.location})`;
}

function openLightboxById(plateId: string): void {
  const pool = visiblePlates.length > 0 ? visiblePlates : PORTFOLIO_PLATES;
  let idx = pool.findIndex((item) => item.id === plateId);

  // If clicked from hero while a different category filter is active, switch pool cleanly
  if (idx === -1) {
    setFilter('all');
    idx = PORTFOLIO_PLATES.findIndex((item) => item.id === plateId);
  }

  currentLightboxIndex = Math.max(0, idx);
  renderLightboxPlate();

  if (!lightboxInstance) {
    lightboxInstance = new bootstrap.Modal(getElement<HTMLElement>('lightboxModal'));
  }
  lightboxInstance.show();
}

function stepLightbox(delta: number): void {
  const pool = visiblePlates.length > 0 ? visiblePlates : PORTFOLIO_PLATES;
  if (pool.length === 0) {
    return;
  }
  currentLightboxIndex = (currentLightboxIndex + delta + pool.length) % pool.length;
  renderLightboxPlate();
}

function collapseMobileNav(): void {
  const navCollapseEl = document.getElementById('primaryNavCollapse');
  if (!navCollapseEl || !navCollapseEl.classList.contains('show')) {
    return;
  }
  const instance = bootstrap.Collapse.getOrCreateInstance(navCollapseEl, {toggle: false});
  instance.hide();
}

function init(): void {
  populatePlateSelect();
  setFilter('all');
  wireImageFallbackHandlers(document);

  // Filter segmented buttons
  document.querySelectorAll<HTMLButtonElement>('[data-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetFilter = (btn.dataset.filter as FilterMode) || 'all';
      setFilter(targetFilter);
    });
  });

  // Top nav filter links + mobile auto-collapse
  document.querySelectorAll<HTMLAnchorElement>('#primaryNavCollapse a').forEach((link) => {
    link.addEventListener('click', () => {
      const navFilter = link.dataset.navFilter as FilterMode | undefined;
      if (navFilter) {
        setFilter(navFilter);
      }
      collapseMobileNav();
    });
  });

  // Hero plate trigger
  document.querySelectorAll<HTMLButtonElement>('[data-plate-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const plateId = btn.dataset.plateId;
      if (plateId) {
        openLightboxById(plateId);
      }
    });
  });

  // Lightbox navigation controls
  getElement<HTMLButtonElement>('lightboxPrevBtn').addEventListener('click', () => stepLightbox(-1));
  getElement<HTMLButtonElement>('lightboxNextBtn').addEventListener('click', () => stepLightbox(1));

  // Keyboard navigation while lightbox is open
  const modalEl = getElement<HTMLElement>('lightboxModal');
  document.addEventListener('keydown', (event) => {
    if (!modalEl.classList.contains('show')) {
      return;
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      stepLightbox(-1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      stepLightbox(1);
    }
  });

  // Lightbox -> Contact form pre-fill
  getElement<HTMLButtonElement>('lightboxInquireBtn').addEventListener('click', (event) => {
    const btn = event.currentTarget as HTMLButtonElement;
    const plateVal = btn.dataset.plateValue ?? '';

    const typeSelect = getElement<HTMLSelectElement>('inquiryType');
    const plateSelect = getElement<HTMLSelectElement>('inquiryPlate');
    typeSelect.value = 'Archival Print';
    if (plateVal) {
      plateSelect.value = plateVal;
    }

    // Ensure form is visible if previously submitted
    getElement<HTMLFormElement>('inquiryForm').classList.remove('d-none');
    getElement<HTMLDivElement>('inquirySuccess').classList.add('d-none');

    lightboxInstance?.hide();
    setTimeout(() => {
      document.getElementById('contact')?.scrollIntoView({behavior: 'smooth'});
      document.getElementById('inquiryName')?.focus();
    }, 220);
  });

  // Inquiry form Bootstrap validation & submission
  const form = getElement<HTMLFormElement>('inquiryForm');
  const successBox = getElement<HTMLDivElement>('inquirySuccess');

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    event.stopPropagation();

    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      return;
    }

    const name = getElement<HTMLInputElement>('inquiryName').value.trim();
    const email = getElement<HTMLInputElement>('inquiryEmail').value.trim();
    const inquiryType = getElement<HTMLSelectElement>('inquiryType').value;
    const plate = getElement<HTMLSelectElement>('inquiryPlate').value;

    getElement<HTMLElement>('inquirySuccessHeading').textContent = `Thank you, ${name}.`;
    getElement<HTMLElement>('inquirySuccessSummary').textContent = plate
      ? `Your ${inquiryType.toLowerCase()} inquiry referencing "${plate}" has been logged. Studio confirmation will be sent to ${email} within 24 hours.`
      : `Your ${inquiryType.toLowerCase()} inquiry has been logged. Studio confirmation will be sent to ${email} within 24 hours.`;

    form.classList.add('d-none');
    form.classList.remove('was-validated');
    successBox.classList.remove('d-none');
  });

  getElement<HTMLButtonElement>('resetInquiryBtn').addEventListener('click', () => {
    form.reset();
    form.classList.remove('was-validated', 'd-none');
    successBox.classList.add('d-none');
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
