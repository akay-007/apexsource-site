(() => {
  const languages = ['es', 'fr', 'de', 'it', 'pt', 'ar', 'ru', 'ja', 'ko'];
  const rows = (source) => Object.fromEntries(Object.entries(source).map(([key, text]) => {
    const words = text.split('|');
    if (words.length !== languages.length || words.some((word) => !word.trim())) {
      throw new Error('Incomplete translation: ' + key);
    }
    return [key, Object.fromEntries(languages.map((lang, index) => [lang, words[index]]))];
  }));

  window.apexCatalogTerms = {
    names: rows({
      'Water-Cooled Remote-Control Mower': 'Cortacésped teledirigido refrigerado por agua|Tondeuse télécommandée à refroidissement liquide|Funkmäher mit Wasserkühlung|Falciatrice radiocomandata con raffreddamento a liquido|Corta-relva telecomandado com refrigeração a água|جزازة بتحكم عن بُعد وتبريد مائي|Радиоуправляемая косилка с жидкостным охлаждением|水冷式リモコン草刈機|수랭식 원격 제어 제초기',
      'Remote-Control Flail Mower': 'Desbrozadora de martillos teledirigida|Broyeur à fléaux télécommandé|Funkgesteuerter Schlegelmulcher|Trincia a flagelli radiocomandata|Triturador de martelos telecomandado|جزازة مطارق بتحكم عن بُعد|Радиоуправляемая молотковая косилка|リモコン式フレールモア|원격 제어 플레일 제초기',
      'Mini Tank Remote-Control Mower': 'Minicortacésped de orugas teledirigido|Tondeuse compacte à chenilles télécommandée|Kompakter Funk-Raupenmäher|Falciatrice compatta cingolata radiocomandata|Corta-relva compacto de lagartas telecomandado|جزازة مجنزرة صغيرة بتحكم عن بُعد|Компактная радиоуправляемая гусеничная косилка|小型クローラ式リモコン草刈機|소형 원격 제어 궤도 제초기',
      'Tank Remote-Control Mower': 'Cortacésped de orugas teledirigido|Tondeuse à chenilles télécommandée|Funkgesteuerter Raupenmäher|Falciatrice cingolata radiocomandata|Corta-relva de lagartas telecomandado|جزازة مجنزرة بتحكم عن بُعد|Радиоуправляемая гусеничная косилка|クローラ式リモコン草刈機|원격 제어 궤도 제초기',
      'Remote-Control Air-Blast Sprayer': 'Pulverizador neumático teledirigido|Pulvérisateur à flux d’air télécommandé|Funkgesteuertes Gebläsesprühgerät|Irroratrice ad aria radiocomandata|Pulverizador com ventilador telecomandado|مرش هوائي بتحكم عن بُعد|Радиоуправляемый вентиляторный опрыскиватель|送風式リモコン防除機|원격 제어 송풍식 방제기',
      'Remote-Control Sprayer': 'Pulverizador teledirigido|Pulvérisateur télécommandé|Funkgesteuertes Sprühgerät|Irroratrice radiocomandata|Pulverizador telecomandado|مرش بتحكم عن بُعد|Радиоуправляемый опрыскиватель|リモコン防除機|원격 제어 방제기',
      'Wheeled Lawn Mower': 'Cortacésped de ruedas|Tondeuse à roues|Radmäher|Falciatrice a ruote|Corta-relva de rodas|جزازة بعجلات|Колёсная газонокосилка|車輪式草刈機|바퀴형 제초기',
      'Tracked Lawn Mower': 'Cortacésped de orugas|Tondeuse à chenilles|Raupenmäher|Falciatrice cingolata|Corta-relva de lagartas|جزازة مجنزرة|Гусеничная газонокосилка|クローラ式草刈機|궤도형 제초기',
      'Tracked Lawn Mower, Simple Version': 'Cortacésped de orugas, versión básica|Tondeuse à chenilles, version de base|Raupenmäher, Basisausführung|Falciatrice cingolata, versione base|Corta-relva de lagartas, versão básica|جزازة مجنزرة، الإصدار الأساسي|Гусеничная косилка, базовая версия|クローラ式草刈機（簡易型）|궤도형 제초기 기본형',
      'Tracked Tank Lawn Mower': 'Cortacésped de orugas anchas|Tondeuse à chenilles larges|Mäher mit breiten Raupenketten|Falciatrice a cingoli larghi|Corta-relva de lagartas largas|جزازة بجنازير عريضة|Широкогусеничная газонокосилка|幅広クローラ式草刈機|광폭 궤도 제초기',
      'Remote-Controlled Grass Shredder': 'Trituradora de hierba teledirigida|Broyeur d’herbe télécommandé|Funkgesteuerter Gras-Schlegelmulcher|Trinciaerba radiocomandata|Triturador de erva telecomandado|مفرمة عشب بتحكم عن بُعد|Радиоуправляемый измельчитель травы|リモコン式草粉砕機|원격 제어 풀 파쇄기',
      'Electric Tracked Lawn Mower': 'Cortacésped eléctrico de orugas|Tondeuse électrique à chenilles|Elektrischer Raupenmäher|Falciatrice elettrica cingolata|Corta-relva elétrico de lagartas|جزازة مجنزرة كهربائية|Электрическая гусеничная газонокосилка|電動クローラ式草刈機|전동 궤도형 제초기',
      'Electric Grass Mower': 'Cortacésped eléctrico|Tondeuse électrique|Elektromäher|Falciatrice elettrica|Corta-relva elétrico|جزازة كهربائية|Электрическая газонокосилка|電動草刈機|전동 제초기',
      'Compact Remote-Control Tracked Mower': 'Cortacésped compacto de orugas teledirigido|Tondeuse compacte à chenilles télécommandée|Kompakter Funk-Raupenmäher|Falciatrice compatta cingolata radiocomandata|Corta-relva compacto de lagartas telecomandado|جزازة مجنزرة مدمجة بتحكم عن بُعد|Компактная радиоуправляемая гусеничная косилка|コンパクトなクローラ式リモコン草刈機|소형 원격 제어 궤도 제초기',
      'All-Terrain Remote-Control Tracked Mower': 'Cortacésped todoterreno de orugas teledirigido|Tondeuse tout-terrain à chenilles télécommandée|Funk-Raupenmäher für unebenes Gelände|Falciatrice cingolata fuoristrada radiocomandata|Corta-relva todo-o-terreno de lagartas telecomandado|جزازة مجنزرة لجميع التضاريس بتحكم عن بُعد|Радиоуправляемая гусеничная косилка для пересечённой местности|不整地向けクローラ式リモコン草刈機|험지용 원격 제어 궤도 제초기',
      'Diesel Remote-Control Flail Mower': 'Desbrozadora diésel de martillos teledirigida|Broyeur diesel à fléaux télécommandé|Funkgesteuerter Diesel-Schlegelmulcher|Trincia diesel a flagelli radiocomandata|Triturador a diesel de martelos telecomandado|جزازة مطارق ديزل بتحكم عن بُعد|Радиоуправляемая дизельная молотковая косилка|ディーゼル式リモコンフレールモア|디젤 원격 제어 플레일 제초기',
      'Gasoline Flail Mower Series': 'Desbrozadora de martillos de gasolina, serie {number}|Broyeur à fléaux à essence, série {number}|Benzin-Schlegelmulcher der Serie {number}|Trincia a flagelli a benzina, serie {number}|Triturador de martelos a gasolina, série {number}|جزازة مطارق بنزين، سلسلة {number}|Бензиновая молотковая косилка серии {number}|{number}シリーズ ガソリン式フレールモア|{number} 시리즈 가솔린 플레일 제초기',
      'Water-Cooled Diesel Tracked Mower': 'Cortacésped diésel de orugas refrigerado por agua|Tondeuse diesel à chenilles à refroidissement liquide|Wassergekühlter Diesel-Raupenmäher|Falciatrice diesel cingolata raffreddata a liquido|Corta-relva a diesel de lagartas com refrigeração a água|جزازة ديزل مجنزرة بتبريد مائي|Дизельная гусеничная косилка с жидкостным охлаждением|水冷ディーゼルクローラ式草刈機|수랭 디젤 궤도 제초기',
      'Water-Cooled Diesel Flail Mower': 'Desbrozadora diésel de martillos refrigerada por agua|Broyeur diesel à fléaux à refroidissement liquide|Wassergekühlter Diesel-Schlegelmulcher|Trincia diesel a flagelli raffreddata a liquido|Triturador de martelos a diesel com refrigeração a água|جزازة مطارق ديزل بتبريد مائي|Дизельная молотковая косилка с жидкостным охлаждением|水冷ディーゼルフレールモア|수랭 디젤 플레일 제초기',
      'Multifunction Tracked Mower & Tiller': 'Cortacésped y cultivador multifunción de orugas|Tondeuse et bineuse multifonction à chenilles|Raupen-Multifunktionsmäher mit Bodenfräse|Falciatrice e fresa multifunzione cingolata|Corta-relva e fresa multifunções de lagartas|جزازة وعزّاقة مجنزرة متعددة الوظائف|Многофункциональная гусеничная косилка с почвофрезой|多機能クローラ式草刈・耕うん機|다기능 궤도 제초·경운기',
      'Remote-Control Snow Blower': 'Quitanieves teledirigido de {width}|Fraise à neige télécommandée de {width}|Funk-Schneefräse mit {width} Räumbreite|Spazzaneve radiocomandato da {width}|Soprador de neve telecomandado de {width}|قاذف ثلج بتحكم عن بُعد بعرض {width}|Радиоуправляемый снегоуборщик, {width}|{width}リモコン除雪機|{width} 원격 제어 제설기',
      'Ditching Blade': 'Cuchilla zanjadora|Lame de creusement de tranchée|Grabenfräsmesser|Lama per scavo di fossi|Lâmina abre-valas|شفرة حفر الخنادق|Нож для нарезки канав|溝掘り刃|도랑 파기 날',
      'Weeding Wheel': 'Rueda desherbadora|Roue de désherbage|Unkrautjäterrad|Ruota diserbante|Roda capinadora|عجلة إزالة الأعشاب|Прополочное колесо|除草輪|제초 휠',
      'Backfilling Attachment': 'Accesorio de relleno|Accessoire de remblayage|Verfüllanbaugerät|Accessorio per il reinterro|Acessório de enchimento|ملحق الردم|Насадка для обратной засыпки|埋め戻しアタッチメント|되메우기 어태치먼트',
      'Rotary Tiller Blade': 'Cuchilla de fresa rotativa|Lame de fraise rotative|Bodenfräsmesser|Lama per fresa rotativa|Lâmina de fresa rotativa|شفرة العزّاقة الدوارة|Нож ротационной почвофрезы|ロータリー耕うん刃|로터리 경운 날'
    }),
    families: rows({
      'F-Series Diesel Flail Mowers': 'Desbrozadoras diésel de martillos, serie F|Broyeurs diesel à fléaux, série F|Diesel-Schlegelmulcher der F-Serie|Trince diesel a flagelli, serie F|Trituradores de martelos a diesel, série F|جزازات مطارق ديزل، سلسلة F|Дизельные молотковые косилки серии F|Fシリーズ ディーゼルフレールモア|F 시리즈 디젤 플레일 제초기',
      'B-Series Tank Mowers': 'Cortacéspedes de orugas, serie B|Tondeuses à chenilles, série B|Raupenmäher der B-Serie|Falciatrici cingolate, serie B|Corta-relvas de lagartas, série B|جزازات مجنزرة، سلسلة B|Гусеничные косилки серии B|Bシリーズ クローラ式草刈機|B 시리즈 궤도 제초기',
      'Hybrid Tracked Mowers': 'Cortacéspedes híbridos de orugas|Tondeuses hybrides à chenilles|Hybrid-Raupenmäher|Falciatrici ibride cingolate|Corta-relvas híbridos de lagartas|جزازات مجنزرة هجينة|Гибридные гусеничные косилки|ハイブリッドクローラ式草刈機|하이브리드 궤도 제초기',
      'Wide-Track Tank Mowers': 'Cortacéspedes de orugas anchas|Tondeuses à chenilles larges|Breitspur-Raupenmäher|Falciatrici a cingoli larghi|Corta-relvas de lagartas largas|جزازات بجنازير عريضة|Широкогусеничные косилки|幅広クローラ式草刈機|광폭 궤도 제초기',
      'Hydraulic-Deck Grass Shredders': 'Trituradoras de hierba con elevación hidráulica|Broyeurs d’herbe à relevage hydraulique|Grasmulcher mit hydraulischem Hubwerk|Trinciaerba con sollevamento idraulico|Trituradores de erva com elevação hidráulica|مفارم عشب برفع هيدروليكي|Измельчители травы с гидроподъёмом деки|油圧昇降式草粉砕機|유압 승강식 풀 파쇄기',
      'D-Series Diesel Flail Mowers': 'Desbrozadoras diésel de martillos, serie D|Broyeurs diesel à fléaux, série D|Diesel-Schlegelmulcher der D-Serie|Trince diesel a flagelli, serie D|Trituradores de martelos a diesel, série D|جزازات مطارق ديزل، سلسلة D|Дизельные молотковые косилки серии D|Dシリーズ ディーゼルフレールモア|D 시리즈 디젤 플레일 제초기',
      'Gasoline Flail Mowers Series': 'Desbrozadoras de martillos de gasolina, serie {number}|Broyeurs à fléaux à essence, série {number}|Benzin-Schlegelmulcher der Serie {number}|Trince a flagelli a benzina, serie {number}|Trituradores de martelos a gasolina, série {number}|جزازات مطارق بنزين، سلسلة {number}|Бензиновые молотковые косилки серии {number}|{number}シリーズ ガソリン式フレールモア|{number} 시리즈 가솔린 플레일 제초기',
      'Tracked Snow Blowers': 'Quitanieves de orugas|Fraises à neige à chenilles|Raupen-Schneefräsen|Spazzaneve cingolati|Sopradores de neve de lagartas|قاذفات ثلج مجنزرة|Гусеничные снегоуборщики|クローラ式除雪機|궤도형 제설기',
      '550 mm Simple': '550 mm básico|550 mm, version de base|550 mm Basis|550 mm, base|550 mm, básico|550 mm، أساسي|550 mm, базовая версия|550 mm 簡易型|550 mm 기본형'
    }),
    specs: rows({
      'Cutting width': 'Ancho de corte|Largeur de coupe|Schnittbreite|Larghezza di taglio|Largura de corte|عرض القص|Ширина скашивания|刈幅|절단 폭',
      'Cutting height': 'Altura de corte|Hauteur de coupe|Schnitthöhe|Altezza di taglio|Altura de corte|ارتفاع القص|Высота скашивания|刈高|절단 높이',
      'Engine model': 'Modelo del motor|Modèle du moteur|Motormodell|Modello del motore|Modelo do motor|طراز المحرك|Модель двигателя|エンジン型式|엔진 모델',
      'Blade shaft speed': 'Régimen del eje de cuchillas|Vitesse du rotor|Messerdrehzahl|Regime del rotore|Rotação do eixo de lâminas|سرعة محور الشفرات|Частота вращения ротора|刃軸回転数|칼날 축 회전수',
      'Operating slope': 'Pendiente de trabajo|Pente de travail|Arbeitsneigung|Pendenza di lavoro|Inclinação de trabalho|انحدار التشغيل|Рабочий уклон|作業傾斜角|작업 경사도',
      'Remote range': 'Alcance del mando|Portée de la télécommande|Funkreichweite|Portata del radiocomando|Alcance do comando|مدى التحكم عن بُعد|Дальность управления|リモコン到達距離|원격 제어 거리',
      'Track width': 'Ancho de oruga|Largeur des chenilles|Kettenbreite|Larghezza dei cingoli|Largura das lagartas|عرض الجنزير|Ширина гусеницы|クローラ幅|궤도 폭',
      'Dimensions': 'Dimensiones|Dimensions|Abmessungen|Dimensioni|Dimensões|الأبعاد|Габариты|機体寸法|외형 치수',
      'Net weight': 'Peso neto|Poids net|Nettogewicht|Peso netto|Peso líquido|الوزن الصافي|Масса нетто|正味重量|순중량',
      'Engine': 'Motor|Moteur|Motor|Motore|Motor|المحرك|Двигатель|エンジン|엔진',
      'Flail blades': 'Cuchillas de martillos|Nombre de fléaux|Schlegelmesser|Lame a flagello|Lâminas de martelo|شفرات المطارق|Молотковые ножи|フレール刃数|플레일 칼날 수',
      'Climbing ability': 'Capacidad de ascenso|Capacité de franchissement|Steigfähigkeit|Capacità di salita|Capacidade de subida|القدرة على صعود المنحدرات|Преодолеваемый уклон|登坂能力|등판 능력',
      'Fuel tank': 'Depósito de combustible|Réservoir de carburant|Kraftstofftank|Serbatoio del carburante|Depósito de combustível|خزان الوقود|Топливный бак|燃料タンク容量|연료 탱크',
      'Power': 'Potencia|Puissance|Leistung|Potenza|Potência|القدرة|Мощность|出力|출력',
      'Displacement': 'Cilindrada|Cylindrée|Hubraum|Cilindrata|Cilindrada|سعة المحرك|Рабочий объём двигателя|排気量|배기량',
      'Travel speed': 'Velocidad de avance|Vitesse de déplacement|Fahrgeschwindigkeit|Velocità di avanzamento|Velocidade de deslocação|سرعة السير|Скорость движения|走行速度|주행 속도',
      'Tank capacity': 'Capacidad del depósito|Capacité de la cuve|Behälterkapazität|Capacità del serbatoio|Capacidade do depósito|سعة خزان الرش|Вместимость бака|薬液タンク容量|약액 탱크 용량',
      'Spray width': 'Ancho de pulverización|Largeur de pulvérisation|Sprühbreite|Larghezza di irrorazione|Largura de pulverização|عرض الرش|Ширина распыления|散布幅|살포 폭',
      'Nozzles': 'Boquillas|Buses|Düsen|Ugelli|Bicos|الفوهات|Форсунки|ノズル数|노즐 수',
      'Gasoline engine': 'Motor de gasolina|Moteur à essence|Benzinmotor|Motore a benzina|Motor a gasolina|محرك بنزين|Бензиновый двигатель|ガソリンエンジン|가솔린 엔진',
      'Flow rate': 'Caudal|Débit|Fördermenge|Portata|Caudal|معدل التدفق|Расход|流量|유량',
      'Pressure': 'Presión|Pression|Druck|Pressione|Pressão|الضغط|Давление|圧力|압력',
      'Boom height': 'Altura de la barra|Hauteur de la rampe|Gestängehöhe|Altezza della barra|Altura da barra|ارتفاع ذراع الرش|Высота штанги|ブーム高さ|분무 붐 높이',
      'Spray height': 'Altura de pulverización|Hauteur de pulvérisation|Sprühhöhe|Altezza di irrorazione|Altura de pulverização|ارتفاع الرش|Высота распыления|散布高さ|살포 높이',
      'Diesel engine': 'Motor diésel|Moteur diesel|Dieselmotor|Motore diesel|Motor a diesel|محرك ديزل|Дизельный двигатель|ディーゼルエンジン|디젤 엔진',
      'Engine power': 'Potencia del motor|Puissance du moteur|Motorleistung|Potenza del motore|Potência do motor|قدرة المحرك|Мощность двигателя|エンジン出力|엔진 출력',
      'Rated climbing angle': 'Ángulo de ascenso nominal|Angle de montée nominal|Nennsteigwinkel|Angolo di salita nominale|Ângulo nominal de subida|زاوية الصعود الاسمية|Номинальный угол подъёма|公称登坂角|정격 등판 각도',
      'Rated productivity': 'Rendimiento nominal|Rendement nominal|Nennflächenleistung|Produttività nominale|Produtividade nominal|الإنتاجية الاسمية|Номинальная производительность|公称作業能率|정격 작업 능률',
      'Machine weight': 'Peso de la máquina|Poids de la machine|Maschinengewicht|Peso della macchina|Peso da máquina|وزن الآلة|Масса машины|機体重量|기계 중량',
      'Cutting deck power': 'Potencia del motor de corte|Puissance du moteur de coupe|Leistung des Mähwerks|Potenza del motore di taglio|Potência do motor de corte|قدرة وحدة القص|Мощность режущего узла|刈取モーター出力|절단 장치 출력',
      'Battery voltage': 'Tensión de batería|Tension de la batterie|Batteriespannung|Tensione della batteria|Tensão da bateria|جهد البطارية|Напряжение аккумулятора|バッテリー電圧|배터리 전압',
      'Approximate runtime': 'Autonomía aproximada|Autonomie indicative|Ungefähre Laufzeit|Autonomia indicativa|Autonomia aproximada|مدة التشغيل التقريبية|Примерное время работы|連続運転時間の目安|예상 작동 시간',
      'Engine options': 'Opciones de motor|Options de motorisation|Motoroptionen|Opzioni motore|Opções de motor|خيارات المحرك|Варианты двигателя|エンジンの選択肢|엔진 옵션',
      'Tilling width': 'Ancho de laboreo|Largeur de travail du sol|Fräsbreite|Larghezza di fresatura|Largura de fresagem|عرض الحراثة|Ширина культивации|耕うん幅|경운 폭',
      'Tilling depth': 'Profundidad de laboreo|Profondeur de travail du sol|Frästiefe|Profondità di fresatura|Profundidade de fresagem|عمق الحراثة|Глубина культивации|耕うん深さ|경운 깊이',
      'Ditching width': 'Ancho de zanja|Largeur de tranchée|Grabenbreite|Larghezza del fosso|Largura da vala|عرض الخندق|Ширина канавы|溝幅|도랑 폭',
      'Ditching depth': 'Profundidad de zanja|Profondeur de tranchée|Grabentiefe|Profondità del fosso|Profundidade da vala|عمق الخندق|Глубина канавы|溝深さ|도랑 깊이',
      'Clearing width': 'Ancho de despeje|Largeur de déneigement|Räumbreite|Larghezza di sgombero|Largura de limpeza|عرض إزالة الثلج|Ширина уборки|除雪幅|제설 폭',
      'Throw distance': 'Distancia de expulsión|Distance d’éjection|Auswurfweite|Distanza di lancio|Distância de projeção|مسافة القذف|Дальность выброса|投雪距離|투설 거리',
      'Clearing depth': 'Altura de nieve admisible|Hauteur de neige admissible|Räumhöhe|Altezza neve|Altura de neve|عمق الثلج القابل للإزالة|Высота убираемого снега|除雪高さ|제설 높이',
      'Spiral blades': 'Cuchillas helicoidales|Lames hélicoïdales|Spiralmesser|Lame elicoidali|Lâminas helicoidais|الشفرات الحلزونية|Спиральные ножи|らせん刃数|나선형 칼날 수',
      'Compatible machine': 'Máquina compatible|Machine compatible|Kompatible Maschine|Macchina compatibile|Máquina compatível|الآلة المتوافقة|Совместимая машина|適合機種|호환 기종',
      'Compatible machines': 'Máquinas compatibles|Machines compatibles|Kompatible Maschinen|Macchine compatibili|Máquinas compatíveis|الآلات المتوافقة|Совместимые машины|適合機種|호환 기종',
      'Blades': 'Cuchillas|Lames|Messer|Lame|Lâminas|الشفرات|Ножи|刃数|칼날 수',
      'Mounting': 'Montaje|Montage|Anbau|Montaggio|Montagem|التركيب|Крепление|取付位置|장착 위치',
      'Optional attachment': 'Accesorio opcional|Accessoire en option|Optionales Anbaugerät|Accessorio opzionale|Acessório opcional|ملحق اختياري|Опциональное орудие|オプションアタッチメント|선택 어태치먼트'
    })
  };
})();
