(() => {
  const languageNames = {
    en: 'English', es: 'Español', fr: 'Français', de: 'Deutsch', it: 'Italiano',
    pt: 'Português', zh: '中文', ar: 'العربية', ru: 'Русский', ja: '日本語', ko: '한국어'
  };
  const languages = Object.keys(languageNames);
  const terms = window.apexCatalogTerms;
  const ui = window.apexUi;
  const interfaceTerms = {
    language: 'Language|Idioma|Langue|Sprache|Lingua|Idioma|语言|اللغة|Язык|言語|언어',
    mainNav: 'Main navigation|Navegación principal|Navigation principale|Hauptnavigation|Navigazione principale|Navegação principal|主导航|التنقل الرئيسي|Основная навигация|メインナビゲーション|주 메뉴',
    footerNav: 'Footer navigation|Navegación del pie de página|Navigation de pied de page|Fußnavigation|Navigazione a piè di pagina|Navegação do rodapé|页脚导航|التنقل في التذييل|Навигация в подвале|フッターナビゲーション|하단 메뉴',
    productPage: 'Full product details|Ficha completa del producto|Fiche produit complète|Vollständige Produktdetails|Scheda prodotto completa|Ficha completa do produto|完整产品详情|تفاصيل المنتج الكاملة|Полная карточка товара|製品の詳細ページ|전체 제품 상세 정보',
    breadcrumb: 'Breadcrumb|Ruta de navegación|Fil d’Ariane|Brotkrümelnavigation|Percorso di navigazione|Caminho de navegação|当前位置|مسار التنقل|Путь навигации|パンくずリスト|탐색 경로',
    siteTitle: 'Remote-Controlled Equipment|Equipos teledirigidos|Équipements télécommandés|Funkgesteuerte Maschinen|Attrezzature radiocomandate|Equipamentos telecomandados|遥控机械设备|معدات بتحكم عن بُعد|Радиоуправляемая техника|リモコン式作業機|원격 제어 장비',
    snowPlowFilter: 'With optional snow plow|Con pala quitanieves opcional|Avec lame de déneigement en option|Mit optionalem Schneeschild|Con lama sgombraneve opzionale|Com lâmina limpa-neves opcional|可选推雪铲|مع شفرة ثلج اختيارية|С опциональным снегоотвалом|除雪ブレード対応|제설 블레이드 옵션',
    formName: 'Name|Nombre|Nom|Name|Nome|Nome|姓名|الاسم|Имя|お名前|이름',
    formEmail: 'Email|Correo electrónico|Adresse e-mail|E-Mail|E-mail|E-mail|电子邮箱|البريد الإلكتروني|Электронная почта|メールアドレス|이메일',
    formCompany: 'Company|Empresa|Entreprise|Unternehmen|Azienda|Empresa|公司|الشركة|Компания|会社名|회사명',
    formDestination: 'Destination country|País de destino|Pays de destination|Bestimmungsland|Paese di destinazione|País de destino|目的国家或地区|بلد الوجهة|Страна назначения|仕向国・地域|배송 대상 국가',
    formModel: 'Model|Modelo|Modèle|Modell|Modello|Modelo|型号|الطراز|Модель|型式|모델',
    formModelUnknown: 'Not sure yet|Aún no lo sé|Pas encore déterminé|Noch unentschieden|Non ancora deciso|Ainda a definir|暂未确定|لم أقرر بعد|Пока не определена|未定|아직 미정',
    formQuantity: 'Quantity|Cantidad|Quantité|Stückzahl|Quantità|Quantidade|数量|الكمية|Количество|数量|수량',
    formMessage: 'Requirements or questions|Requisitos o preguntas|Besoins ou questions|Anforderungen oder Fragen|Esigenze o domande|Requisitos ou perguntas|具体需求或问题|المتطلبات أو الأسئلة|Требования или вопросы|ご要望・ご質問|요구 사항 또는 질문',
    formHelp: 'An asterisk (*) marks required fields.|Los campos con asterisco (*) son obligatorios.|Les champs marqués d’un astérisque (*) sont obligatoires.|Felder mit Sternchen (*) sind Pflichtfelder.|I campi con asterisco (*) sono obbligatori.|Os campos com asterisco (*) são obrigatórios.|带 * 的字段必填。|الحقول المميزة بعلامة النجمة (*) إلزامية.|Поля со звёздочкой (*) обязательны.|*の付いた項目は必須です。|별표(*)가 있는 항목은 필수입니다.',
    formSend: 'Send inquiry|Enviar consulta|Envoyer la demande|Anfrage senden|Invia richiesta|Enviar pedido|发送询价|إرسال الاستفسار|Отправить запрос|問い合わせを送信|문의 보내기',
    formSending: 'Sending your inquiry…|Enviando tu consulta…|Envoi de votre demande…|Ihre Anfrage wird gesendet…|Invio della richiesta…|A enviar o seu pedido…|正在发送询价…|جارٍ إرسال استفسارك…|Отправляем ваш запрос…|お問い合わせを送信しています…|문의를 보내는 중입니다…',
    formSent: 'Your inquiry has been sent. Our team will reply by email.|Hemos enviado tu consulta. Nuestro equipo te responderá por correo electrónico.|Votre demande a été envoyée. Notre équipe vous répondra par e-mail.|Ihre Anfrage wurde gesendet. Unser Team antwortet per E-Mail.|La richiesta è stata inviata. Il nostro team risponderà via e-mail.|O seu pedido foi enviado. A nossa equipa responderá por e-mail.|询价已发送，我们会通过电子邮件回复。|تم إرسال استفسارك. سيرد فريقنا عبر البريد الإلكتروني.|Запрос отправлен. Наша команда ответит по электронной почте.|お問い合わせを送信しました。担当者がメールで返信します。|문의가 전송되었습니다. 담당자가 이메일로 답변드립니다.',
    formFailed: 'We could not send your inquiry. Please try again or contact us on WhatsApp.|No pudimos enviar tu consulta. Inténtalo de nuevo o contáctanos por WhatsApp.|Impossible d’envoyer votre demande. Réessayez ou contactez-nous sur WhatsApp.|Ihre Anfrage konnte nicht gesendet werden. Versuchen Sie es erneut oder kontaktieren Sie uns über WhatsApp.|Non siamo riusciti a inviare la richiesta. Riprova o contattaci su WhatsApp.|Não conseguimos enviar o seu pedido. Tente novamente ou contacte-nos no WhatsApp.|询价发送失败，请重试，或通过 WhatsApp 联系我们。|تعذّر إرسال استفسارك. حاول مرة أخرى أو تواصل معنا عبر واتساب.|Не удалось отправить запрос. Попробуйте ещё раз или свяжитесь с нами через WhatsApp.|送信できませんでした。再試行するか、WhatsAppでお問い合わせください。|문의를 보내지 못했습니다. 다시 시도하거나 WhatsApp으로 연락해 주세요.',
    formRateLimit: 'Please wait a minute before sending again.|Espera un minuto antes de volver a enviarla.|Attendez une minute avant de renvoyer votre demande.|Bitte warten Sie eine Minute, bevor Sie die Anfrage erneut senden.|Attendi un minuto prima di riprovare.|Aguarde um minuto antes de voltar a enviar.|请稍等一分钟后再发送。|انتظر دقيقة قبل إعادة الإرسال.|Подождите минуту перед повторной отправкой.|1分ほど待ってから再送信してください。|1분 후에 다시 보내 주세요.'
  };

  for (const [key, row] of Object.entries(interfaceTerms)) {
    const translations = row.split('|');
    if (translations.length !== languages.length) throw new Error('Incomplete UI label: ' + key);
    languages.forEach((lang, i) => { ui[lang][key] = translations[i]; });
  }

  const specAliases = { 'Remote control range': 'Remote range', 'Engine output': 'Engine power' };
  const rpm = { es: 'r/min', fr: 'tr/min', de: 'U/min', it: 'giri/min', pt: 'rpm',
    zh: '转/分钟', ar: 'دورة/دقيقة', ru: 'об/мин', ja: '回転/分', ko: '회/분' };

  function format(template, values = {}) {
    return template.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? '');
  }

  function languageTag(lang) {
    return lang === 'zh' ? 'zh-CN' : lang;
  }

  function text(lang, key, values) {
    return format(ui[lang][key], values);
  }

  function slug(product) {
    return product.id.replace(/^he-/, 'as-');
  }

  function pagePath(lang, product, hosted = false) {
    const prefix = lang === 'en' ? '' : lang + '/';
    if (hosted) return prefix + (product ? 'products/' + slug(product).replace(/^apex-/, '') + '/' : '');
    return prefix + (product ? 'products/' + slug(product) + '.html' : 'index.html');
  }

  function quotePath(lang, product, hosted = false) {
    return pagePath(lang, undefined, hosted) + (product ? '?quote=' + encodeURIComponent(slug(product)) : '') + '#quote-form';
  }

  function productName(product, lang) {
    if (product.name[lang]) return product.name[lang];
    const series = product.name.en.match(/^(\d+) Series Gasoline Flail Mower$/);
    if (series) return format(terms.names['Gasoline Flail Mower Series'][lang], { number: series[1] });
    if (product.name.en.endsWith(' mm Remote-Control Snow Blower')) {
      return format(terms.names['Remote-Control Snow Blower'][lang], { width: specValue(product.specs[0].value, lang) });
    }
    return terms.names[product.name.en][lang];
  }

  function familyName(family, lang) {
    if (family.name[lang]) return family.name[lang];
    const series = family.name.en.match(/^(\d+) Series Gasoline Flail Mowers$/);
    if (series) return format(terms.families['Gasoline Flail Mowers Series'][lang], { number: series[1] });
    return terms.families[family.name.en][lang];
  }

  function specLabel(spec, lang) {
    return spec[lang] ?? terms.specs[specAliases[spec.en] ?? spec.en][lang];
  }

  function specValue(value, lang) {
    const source = typeof value === 'string' ? value : value[lang] ?? value.en;
    if (lang === 'en') return source;
    const number = new Intl.NumberFormat(languageTag(lang), { maximumFractionDigits: 8, numberingSystem: 'latn' });
    return source.replace(/\b(?:\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+\.\d+)\b/g,
      (amount) => number.format(Number(amount.replaceAll(',', ''))))
      .replace(/\brpm\b/g, rpm[lang]);
  }

  function description(product, lang) {
    if (product.description[lang]) return product.description[lang];
    const feature = window.apexCatalogDescriptions[product.id][lang];
    const highlights = product.specs.filter((spec) => spec.en !== 'Compatible machine').slice(0, 2);
    return [feature, highlights.map((spec) => specLabel(spec, lang) + ': ' + specValue(spec.value, lang)).join(' · ')]
      .filter(Boolean).join(' ');
  }

  function variantLabel(family, product, lang) {
    const label = family.labels?.[product.id];
    if (label) return label[lang] ?? terms.families[label.en][lang];
    const width = product.specs.find((spec) => ['Cutting width', 'Clearing width'].includes(spec.en));
    return width ? specValue(width.value, lang) : product.model;
  }

  function quoteLinks(product, lang, fields) {
    const model = product ? product.model + ' · ' + productName(product, lang) : text(lang, 'formModelUnknown');
    const subject = encodeURIComponent(product ? text(lang, 'enquirySubject', { model })
      : 'ApexSource · ' + text(lang, 'quote'));
    let message = text(lang, 'enquiryBody', { model });
    if (fields) {
      const labels = {
        name: 'formName', email: 'formEmail', company: 'formCompany', destination: 'formDestination',
        model: 'formModel', quantity: 'formQuantity', message: 'formMessage'
      };
      message = Object.entries({ ...fields, model }).filter(([, value]) => value).map(([key, value]) =>
        text(lang, labels[key]) + (lang === 'zh' || lang === 'ja' ? '：' : ': ') + value).join('\n');
    }
    const body = encodeURIComponent(message);
    return {
      email: 'mailto:seanyang2326@gmail.com?subject=' + subject + '&body=' + body,
      whatsapp: 'https://wa.me/8618754739696?text=' + body
    };
  }

  window.apexPresentation = {
    languages, languageNames, languageTag, text, slug, pagePath, quotePath, productName,
    familyName, specLabel, specValue, description, variantLabel, quoteLinks
  };
})();
