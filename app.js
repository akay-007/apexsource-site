(() => {
  'use strict';

  const copy = window.apexUi;
  const presentation = window.apexPresentation;
  const siteRoot = document.documentElement.dataset.root;
  const hosted = document.documentElement.dataset.routes === 'pages';

  const products = window.apexProducts;
  const productById = new Map(products.map((product) => [product.id, product]));
  const productBySlug = new Map(products.map((product) => [presentation.slug(product), product]));
  const modelHash = (product) => '#model/' + encodeURIComponent(presentation.slug(product));
  const productByHash = new Map(products.flatMap((product) => [
    [modelHash(product), product],
    ['#model/' + encodeURIComponent(product.id), product]
  ]));
  const familyByProduct = new Map();
  for (const group of window.apexFamilies) {
    const family = { ...group, variants: group.models.map((id) => productById.get(id)) };
    for (const product of family.variants) familyByProduct.set(product.id, family);
  }
  const categories = ['mowers', 'sprayers', 'snow', 'attachments'];
  const coverModels = { mowers: 'apex-1000-w', sprayers: 'apex-s400', snow: 'he-420-100', attachments: 'as-snow-plow' };
  const plowFilter = 'snow-plow';
  const equipmentTypes = {
    mowers: [
      { key: 'flail', name: { en: 'Flail & brush mowers', zh: '连枷与碎草机' }, entries: [
        'apex-1000-w', 'apex-800-f', 'mower-800-shredder', 'he-192-80', 'he-459-80', 'he-764-80', 'he-zt155', 'he-1105'
      ] },
      { key: 'tracked', name: { en: 'Standard tracked mowers', zh: '标准履带割草机' }, entries: ['mower-550-tracked', 'he-224-55', 'he-608-90'] },
      { key: 'tank', name: { en: 'Wide-track mowers', zh: '宽履带割草机' }, entries: ['apex-550b', 'mower-800-tank'] },
      { key: 'electric', name: { en: 'Electric mowers', zh: '纯电割草机' }, entries: ['mower-550-electric', 'mower-800-electric'] },
      { key: 'wheeled', name: { en: 'Wheeled mowers', zh: '轮式割草机' }, entries: ['mower-500-wheeled'] },
      { key: 'multi', name: { en: 'Multifunction mowers', zh: '多功能割草机' }, entries: ['he-1102'] }
    ],
    sprayers: [
      { key: 'air-blast', name: { en: 'Air-blast sprayers', zh: '风送喷雾机' }, entries: ['apex-s200', 'apex-s400', 'apex-s600', 'apex-s800', 'apex-s1000'] },
      { key: 'boom', name: { en: 'Boom sprayers', zh: '喷杆喷雾机' }, entries: ['apex-s240'] }
    ]
  };
  const typeByEntry = new Map(Object.values(equipmentTypes).flatMap((types) =>
    types.flatMap((type) => type.entries.map((id) => [id, type]))));
  const entries = categories.flatMap((key) => products.filter((product) => product.category === key).flatMap((product) => {
    const family = familyByProduct.get(product.id);
    if (family && family.variants[0] !== product) return [];
    return [{ variants: family?.variants ?? [product], name: family?.name, labels: family?.labels, category: key, type: typeByEntry.get(product.id) }];
  }));
  const categoriesInUse = categories.filter((category) => products.some((product) => product.category === category));
  const pageSize = 9;
  const all = 'all';
  const byId = (id) => document.getElementById(id);
  const languageSelect = byId('language');
  const navToggle = byId('nav-toggle');
  const filterList = byId('filter-list');
  const typeFilter = byId('type-filter');
  const searchField = byId('search');
  const grid = byId('product-grid');
  const moreButton = byId('show-more');
  const details = byId('details');
  const detailVariants = byId('detail-variants');
  const closeDetails = byId('detail-close');
  const quoteForm = byId('quote-form');
  const quoteModel = byId('quote-model');
  const quoteStatus = byId('quote-status');
  const quoteSubmit = byId('quote-submit');

  let language = 'en';
  let category = all;
  let visible = pageSize;
  let activeProduct = null;
  let lastDetailsLink = null;

  function t(key, values = {}) {
    return presentation.text(language, key, values);
  }

  function localized(value) {
    return typeof value === 'string' ? value : value?.[language] ?? value?.en ?? value?.zh ?? '';
  }

  function make(tag, className, content) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (content) element.textContent = content;
    return element;
  }

  function arrow(character) {
    const span = make('span', '', character);
    span.setAttribute('aria-hidden', 'true');
    return span;
  }

  function modelCount(count) {
    return count === 1 ? t('oneModel') : t('count', { count });
  }

  function productImage(product) {
    const img = document.createElement('img');
    img.src = siteRoot + product.image;
    img.alt = presentation.productName(product, language);
    img.loading = 'lazy';
    img.decoding = 'async';
    return img;
  }

  function makeSpecs(list, specs) {
    list.replaceChildren(...specs.map((spec) => {
      const item = document.createElement('div');
      const displayValue = presentation.specValue(spec.value, language);
      const value = make('dd');
      value.dir = typeof spec.value === 'string' ? 'ltr' : 'auto';
      if (spec.links) {
        for (const { id, label } of spec.links) {
          if (value.childElementCount) value.append(' · ');
          const link = make('a', '', label ?? displayValue);
          link.href = siteRoot + presentation.pagePath(language, productById.get(id), hosted);
          value.append(link);
        }
      } else {
        value.textContent = displayValue;
      }
      item.append(make('dt', '', presentation.specLabel(spec, language)), value);
      return item;
    }));
  }

  function renderCollections() {
    byId('collections').replaceChildren(...categoriesInUse.map((key) => {
      const models = products.filter((product) => product.category === key);
      const cover = productById.get(coverModels[key]) ?? models[0];
      const card = make('a', 'collection-card');
      card.href = '#catalog';
      card.dataset.categoryLink = key;
      const photo = make('div', 'collection-media');
      const img = productImage(cover);
      img.alt = '';
      img.loading = 'eager';
      photo.append(img);
      const content = make('div', 'collection-copy');
      const heading = document.createElement('div');
      heading.append(make('h3', '', t(key)), make('p', '', modelCount(models.length)));
      const icon = arrow('↗');
      icon.className = 'collection-arrow';
      content.append(heading, icon);
      card.append(photo, content);
      return card;
    }));
  }

  function renderFilters() {
    filterList.replaceChildren(...[all, ...categoriesInUse].map((key) => {
      const button = make('button', 'filter', t(key));
      button.type = 'button';
      button.dataset.category = key;
      button.setAttribute('aria-pressed', String(category === key));
      return button;
    }));
  }

  function renderTypeFilter(selected = all) {
    const types = equipmentTypes[category] ?? [];
    byId('type-wrap').hidden = types.length === 0;
    const options = types.map((type) => new Option(typeName(type), type.key));
    if (category === 'mowers') options.push(new Option(t('snowPlowFilter'), plowFilter));
    typeFilter.replaceChildren(new Option(t('allTypes'), all), ...options);
    typeFilter.value = selected;
  }

  function typeName(type) {
    return copy[language].typeNames?.[type?.key] ?? localized(type?.name);
  }

  function comparable(text) {
    return String(text ?? '').toLowerCase().normalize('NFKC').replace(/[^\p{L}\p{N}]/gu, '');
  }

  const widthLabels = ['Cutting width', 'Clearing width'];

  function matchingEntries() {
    const terms = searchField.value.trim().split(/\s+/).map(comparable).filter(Boolean);
    const selectedType = typeFilter.value;
    return entries.flatMap((entry) => {
      if (category !== all && entry.category !== category) return [];
      if (selectedType !== all && selectedType !== plowFilter && entry.type?.key !== selectedType) return [];
      const groupTerms = [entry.category, t(entry.category), copy.en[entry.category], copy.zh[entry.category],
        entry.name ? presentation.familyName(entry, language) : '', ...Object.values(entry.name ?? {}),
        ...Object.values(entry.type?.name ?? {}), typeName(entry.type)];
      const matching = entry.variants.filter((product) => {
        const plow = product.specs.find((spec) => spec.links?.some(({ id }) => id === 'as-snow-plow'));
        if (selectedType === plowFilter && !plow) return false;
        const width = product.specs.find((spec) => widthLabels.includes(spec.en));
        const searchable = [...groupTerms, product.model, presentation.productName(product, language),
          ...Object.values(product.name), width?.value, plow ? presentation.specValue(plow.value, language) : '']
          .map(comparable).join(' ');
        return terms.every((term) => searchable.includes(term));
      });
      return matching.length ? [{ entry, product: matching[0] }] : [];
    });
  }

  function addVariantOptions(picker, family, current, onSelect) {
    picker.setAttribute('role', 'group');
    picker.setAttribute('aria-label', t('chooseVariant'));
    picker.replaceChildren(...family.variants.map((variant) => {
      const label = presentation.variantLabel(family, variant, language);
      const button = make('button', 'variant', label);
      button.type = 'button';
      button.dataset.variant = variant.id;
      button.setAttribute('aria-label', label + ' · ' + variant.model);
      button.setAttribute('aria-pressed', String(variant === current));
      button.addEventListener('click', () => onSelect(variant));
      return button;
    }));
  }

  function selectVariant(picker, product) {
    for (const button of picker.children) {
      button.setAttribute('aria-pressed', String(button.dataset.variant === product.id));
    }
  }

  function makeCard({ entry, product }) {
    const grouped = Boolean(entry.name);
    const card = make('article', 'product-card');
    const photo = make('a', 'product-media');
    const img = productImage(product);
    photo.append(img);
    const content = make('div', 'product-copy');
    const model = make('p', 'model');
    model.setAttribute('dir', 'auto');
    const title = make('h3', '', grouped
      ? presentation.familyName(entry, language)
      : presentation.productName(product, language));
    content.append(model, title);
    const picker = make('div', 'variant-picker');
    const specs = make('dl', 'quick-specs');
    const link = make('a', 'text-link', t('viewSpecs'));

    function showVariant(variant) {
      const name = presentation.productName(variant, language);
      img.src = siteRoot + variant.image;
      img.alt = name;
      model.textContent = variant.model;
      const topSpecs = grouped ? variant.specs.filter((spec) => !widthLabels.includes(spec.en)) : variant.specs;
      specs.hidden = topSpecs.length === 0;
      makeSpecs(specs, topSpecs.slice(0, 2));
      const url = siteRoot + presentation.pagePath(language, variant, hosted);
      const linkLabel = t('viewSpecs') + ' · ' + variant.model + ' · ' + name;
      photo.href = url;
      photo.setAttribute('aria-label', linkLabel);
      link.href = url;
      link.dataset.product = variant.id;
      link.setAttribute('aria-label', linkLabel);
      if (grouped) selectVariant(picker, variant);
    }

    if (grouped) {
      addVariantOptions(picker, entry, product, showVariant);
      content.append(picker);
    }
    showVariant(product);
    content.append(specs, link);
    card.append(photo, content);
    return card;
  }

  function renderGrid({ appendFrom = 0 } = {}) {
    const matches = matchingEntries();
    const shown = Math.min(visible, matches.length);
    const nodes = [];
    let previousCategory = matches[appendFrom - 1]?.entry.category;
    let firstCard;
    for (const match of matches.slice(appendFrom, visible)) {
      if (category === all && previousCategory !== match.entry.category) {
        nodes.push(make('h3', 'catalog-category', t(match.entry.category)));
        previousCategory = match.entry.category;
      }
      const card = makeCard(match);
      firstCard ??= card;
      nodes.push(card);
    }
    if (appendFrom) grid.append(...nodes);
    else grid.replaceChildren(...nodes);
    const totalModels = matches.reduce((sum, { entry }) => sum + entry.variants.length, 0);
    const count = t(matches.length > shown ? 'visibleResults' : 'results',
      { shown, cards: matches.length, models: modelCount(totalModels) });
    byId('result-count').textContent = matches.length <= 1 || (totalModels === matches.length && totalModels === shown)
      ? modelCount(totalModels)
      : count;
    byId('empty-state').hidden = matches.length > 0;
    moreButton.hidden = matches.length <= shown;
    return firstCard;
  }

  function setCategory(nextCategory) {
    category = nextCategory;
    visible = pageSize;
    for (const button of filterList.querySelectorAll('[data-category]')) {
      button.setAttribute('aria-pressed', String(button.dataset.category === category));
    }
    renderTypeFilter();
    renderGrid();
  }

  function renderDetails(product) {
    const displayName = presentation.productName(product, language);
    const { whatsapp } = presentation.quoteLinks(product, language);
    byId('detail-type').textContent = t(product.category);
    byId('detail-model').textContent = product.model;
    byId('detail-title').textContent = displayName;
    byId('detail-image').src = siteRoot + product.image;
    byId('detail-image').alt = displayName;
    byId('detail-description').textContent = presentation.description(product, language);
    byId('detail-quote').href = siteRoot + presentation.quotePath(language, product, hosted);
    byId('detail-whatsapp').href = whatsapp;
    byId('detail-page').href = siteRoot + presentation.pagePath(language, product, hosted);
    makeSpecs(byId('detail-specs'), product.specs);
    const family = familyByProduct.get(product.id);
    detailVariants.hidden = !family;
    if (!family) return;
    if (detailVariants.dataset.family !== family.id) {
      detailVariants.dataset.family = family.id;
      addVariantOptions(detailVariants, family, product, (variant) => {
        if (variant === activeProduct) return;
        history.replaceState(null, '', modelHash(variant));
        activeProduct = variant;
        renderDetails(variant);
      });
    }
    selectVariant(detailVariants, product);
  }

  function showLinkedDetails() {
    const legacySections = {
      '#products': '#catalog',
      '#technology': '#equipment',
      '#applications': '#equipment',
      '#services': '#contact',
      '#company': '#contact',
      '#about': '#contact'
    };
    const redirect = legacySections[location.hash];
    if (redirect) {
      history.replaceState(null, '', redirect);
      document.querySelector(redirect).scrollIntoView();
    }
    const product = productByHash.get(location.hash);
    if (!product) {
      if (details.open) details.close();
      return;
    }
    if (location.hash !== modelHash(product)) history.replaceState(null, '', modelHash(product));
    activeProduct = product;
    renderDetails(product);
    if (!details.open) details.showModal();
    details.scrollTop = 0;
  }

  function useLanguage(code) {
    language = Object.hasOwn(copy, code) ? code : 'en';
    document.documentElement.lang = language === 'zh' ? 'zh-CN' : language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    languageSelect.value = language;
    for (const element of document.querySelectorAll('[data-copy]')) {
      const value = t(element.dataset.copy);
      const lines = value.split('\n');
      element.replaceChildren(...lines.flatMap((line, index) => index ? [document.createElement('br'), line] : [line]));
    }
    searchField.placeholder = t('search') + '…';
    for (const element of document.querySelectorAll('[data-copy-aria]')) {
      element.setAttribute('aria-label', t(element.dataset.copyAria));
    }
    filterList.setAttribute('aria-label', t('filters'));
    closeDetails.setAttribute('aria-label', t('closeDetails'));
    renderCollections();
    renderFilters();
    renderTypeFilter(typeFilter.value || all);
    renderGrid();
    delete detailVariants.dataset.family;
    if (activeProduct) renderDetails(activeProduct);
  }

  navToggle.addEventListener('click', () => {
    navToggle.setAttribute('aria-expanded', String(navToggle.getAttribute('aria-expanded') !== 'true'));
  });
  byId('nav').addEventListener('click', (event) => {
    if (event.target.closest('a')) navToggle.setAttribute('aria-expanded', 'false');
  });
  document.addEventListener('click', (event) => {
    const collectionLink = event.target.closest('[data-category-link]');
    if (collectionLink) {
      searchField.value = '';
      setCategory(collectionLink.dataset.categoryLink);
    }
    const specsLink = event.target.closest('[data-product]');
    if (specsLink && event.button === 0 && !event.ctrlKey && !event.metaKey && !event.altKey && !event.shiftKey) {
      event.preventDefault();
      lastDetailsLink = specsLink;
      location.hash = modelHash(productById.get(specsLink.dataset.product));
    }
  });
  filterList.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-category]');
    if (button) setCategory(button.dataset.category);
  });
  typeFilter.addEventListener('change', () => {
    visible = pageSize;
    renderGrid();
  });
  searchField.addEventListener('input', () => {
    visible = pageSize;
    renderGrid();
  });
  byId('reset-search').addEventListener('click', () => {
    searchField.value = '';
    setCategory(all);
    searchField.focus();
  });
  moreButton.addEventListener('click', () => {
    const appendFrom = visible;
    visible += pageSize;
    const firstCard = renderGrid({ appendFrom });
    firstCard?.querySelector('a')?.focus();
  });
  languageSelect.addEventListener('change', () => {
    const url = new URL(siteRoot + presentation.pagePath(languageSelect.value, undefined, hosted), location.href);
    if (category !== all) url.searchParams.set('category', category);
    if (typeFilter.value !== all) url.searchParams.set('type', typeFilter.value);
    if (searchField.value.trim()) url.searchParams.set('q', searchField.value.trim());
    if (quoteModel.value) url.searchParams.set('quote', quoteModel.value);
    url.hash = location.hash || (url.search ? '#catalog' : '');
    location.assign(url);
  });
  function setQuoteStatus(state, key) {
    quoteStatus.dataset.state = state;
    quoteStatus.textContent = t(key);
  }

  quoteForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (quoteSubmit.disabled) return;
    const values = Object.fromEntries([...new FormData(quoteForm)].map(([key, value]) => [key, value.trim()]));
    values.model = productBySlug.get(values.model)?.model ?? '';
    values.language = language;
    quoteSubmit.disabled = true;
    setQuoteStatus('pending', 'formSending');
    try {
      const response = await fetch(quoteForm.action, {
        method: quoteForm.method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values)
      });
      const result = await response.json();
      if (!response.ok || result.ok !== true) {
        setQuoteStatus('error', response.status === 429 ? 'formRateLimit' : 'formFailed');
        return;
      }
      const selectedModel = quoteModel.value;
      quoteForm.reset();
      quoteModel.value = selectedModel;
      setQuoteStatus('sent', 'formSent');
    } catch {
      setQuoteStatus('error', 'formFailed');
    } finally {
      quoteSubmit.disabled = false;
    }
  });
  closeDetails.addEventListener('click', () => details.close());
  details.addEventListener('click', (event) => {
    if (event.target === details) details.close();
  });
  details.addEventListener('close', () => {
    activeProduct = null;
    if (location.hash.startsWith('#model/')) history.replaceState(null, '', '#catalog');
    if (lastDetailsLink?.isConnected) lastDetailsLink.focus({ preventScroll: true });
    lastDetailsLink = null;
  });
  window.addEventListener('hashchange', showLinkedDetails);

  const parameters = new URLSearchParams(location.search);
  const documentLanguage = document.documentElement.lang.toLowerCase().split('-')[0];
  const requestedLanguage = parameters.get('lang')?.toLowerCase().split('-')[0];
  if (Object.hasOwn(copy, requestedLanguage) && requestedLanguage !== documentLanguage) {
    const url = new URL(siteRoot + presentation.pagePath(requestedLanguage, undefined, hosted), location.href);
    parameters.delete('lang');
    url.search = parameters;
    url.hash = location.hash;
    location.replace(url);
  } else {
    const requestedCategory = parameters.get('category');
    if (categoriesInUse.includes(requestedCategory)) category = requestedCategory;
    searchField.value = parameters.get('q') ?? '';
    useLanguage(documentLanguage);
    const requestedType = parameters.get('type');
    if ([...typeFilter.options].some((option) => option.value === requestedType)) {
      typeFilter.value = requestedType;
      renderGrid();
    }
    const requestedQuote = parameters.get('quote');
    if (productBySlug.has(requestedQuote)) quoteModel.value = requestedQuote;
    quoteForm.hidden = false;
    showLinkedDetails();
    if (location.hash === '#quote-form') requestAnimationFrame(() => quoteForm.scrollIntoView());
  }
})();
