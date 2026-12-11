(() => {
  const product = {
    id: 'as-snow-plow',
    category: 'attachments',
    model: 'AS-PLOW',
    name: {
      en: 'Front Snow Plow Blade', es: 'Pala quitanieves delantera', fr: 'Lame de déneigement frontale',
      de: 'Front-Schneeschild', it: 'Lama sgombraneve frontale', pt: 'Lâmina frontal limpa-neves',
      zh: '前置推雪铲', ar: 'شفرة أمامية لدفع الثلج', ru: 'Передний снегоотвал',
      ja: 'フロント除雪ブレード', ko: '전면 제설 블레이드'
    },
    description: {
      en: 'An optional front blade for pushing snow with a compatible tracked mower. The image shows the blade fitted to the machine. Specify the base model when requesting a quote so the blade and mounting can be confirmed.',
      es: 'Pala frontal opcional para empujar nieve con un cortacésped de orugas compatible. La foto muestra la pala instalada. Indique el modelo de la máquina para confirmar la pala y su montaje al pedir presupuesto.',
      fr: 'Lame frontale en option pour pousser la neige avec une tondeuse à chenilles compatible. La photo montre la lame montée. Indiquez le modèle de la machine lors du devis pour confirmer la lame et sa fixation.',
      de: 'Optionales Frontschild zum Schneeräumen mit einem kompatiblen Raupenmäher. Das Bild zeigt das montierte Schild. Geben Sie bei der Angebotsanfrage das Grundmodell an, damit Schild und Anbau geprüft werden können.',
      it: 'Lama frontale opzionale per spingere la neve con una falciatrice cingolata compatibile. La foto mostra la lama montata. Indicare il modello della macchina per verificare lama e attacco al momento del preventivo.',
      pt: 'Lâmina frontal opcional para empurrar neve com um corta-relva de lagartas compatível. A fotografia mostra a lâmina montada. Indique o modelo da máquina no pedido de orçamento para confirmar a lâmina e a fixação.',
      zh: '适配部分履带割草机的前置推雪铲。图片展示装上推雪铲后的整机。询价时请注明主机型号，以确认铲体和安装配置。',
      ar: 'شفرة أمامية اختيارية لدفع الثلج باستخدام جزازة مجنزرة متوافقة. تُظهر الصورة الشفرة بعد تركيبها. اذكر طراز الآلة عند طلب عرض سعر لتأكيد الشفرة وطريقة تركيبها.',
      ru: 'Опциональный передний отвал для уборки снега совместимой гусеничной косилкой. На фото отвал установлен на машине. Укажите базовую модель при запросе цены, чтобы уточнить отвал и крепление.',
      ja: '対応するクローラ式草刈機の前部に取り付け、雪を押して移動するオプションです。写真は装着例です。見積もり時に本体型式を指定し、ブレードと取付仕様をご確認ください。',
      ko: '호환되는 궤도 제초기에 장착하여 눈을 밀어내는 전면 옵션입니다. 사진은 장착 예시입니다. 견적 요청 시 본체 모델을 알려 주시면 블레이드와 장착 사양을 확인할 수 있습니다.'
    },
    image: 'assets/products/machinery/snow-plow.webp',
    specs: []
  };

  const fitment = [
    'he-224-55', 'he-608-90',
    'he-192-80', 'he-195-100', 'he-195-120',
    'he-459-80', 'he-459-100', 'he-459-120',
    'he-764-80', 'he-764-100', 'he-764-120'
  ];
  const compatibleModels = fitment.map((id) => {
    const machine = window.apexProducts.find((entry) => entry.id === id);
    if (!machine) throw new Error('Snow plow fitment is missing: ' + id);
    machine.specs.push({
      en: 'Optional attachment', zh: '选装属具', value: product.name, links: [{ id: product.id }]
    });
    return { id, label: machine.model };
  });

  product.specs.push(
    { en: 'Mounting', zh: '安装位置', value: {
      en: 'Front-mounted', es: 'Montaje delantero', fr: 'Montage frontal', de: 'Frontanbau',
      it: 'Montaggio anteriore', pt: 'Montagem frontal', zh: '前置安装', ar: 'تركيب أمامي',
      ru: 'Переднее крепление', ja: '前部取付', ko: '전면 장착'
    } },
    { en: 'Compatible machines', zh: '适配主机', value: compatibleModels.map(({ label }) => label).join(' / '),
      links: compatibleModels }
  );
  window.apexProducts.push(product);
})();
