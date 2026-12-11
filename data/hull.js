(() => {
  const labels = {
    cuttingWidth: ["Cutting width", "切割宽度"],
    cuttingHeight: ["Cutting height", "切割高度"],
    engine: ["Engine", "发动机"],
    enginePower: ["Engine power", "发动机功率"],
    engineOptions: ["Engine options", "发动机选配"],
    netWeight: ["Net weight", "净重"],
    remoteRange: ["Remote range", "遥控距离"],
    snowWidth: ["Clearing width", "除雪宽度"],
    snowDepth: ["Clearing depth", "除雪高度"],
    throwDistance: ["Throw distance", "抛雪距离"],
    flailBlades: ["Flail blades", "连枷刀片"],
    augerBlades: ["Spiral blades", "螺旋刀"],
    tilledWidth: ["Tilling width", "旋耕宽度"],
    tilledDepth: ["Tilling depth", "旋耕深度"],
    ditchWidth: ["Ditching width", "开沟宽度"],
    ditchDepth: ["Ditching depth", "开沟深度"],
    bladeCount: ["Blades", "刀片数量"],
    compatibility: ["Compatible machine", "适配主机"],
  };

  const product = (model, category, file, page, en, zh, descEn, descZh, specs, id = model.toLowerCase().replace(/^as-/, "he-")) => ({
    id,
    category,
    model,
    name: { en, zh },
    description: { en: descEn, zh: descZh },
    image: "assets/products/hull/" + file + ".webp",
    sourcePage: page,
    specs: Object.entries(specs).map(([key, value]) => {
      const [en, zh] = labels[key];
      return { en, zh, value };
    }),
  });

  const flail = (family, page, en, zh, descEn, descZh, variants, engineSpec) =>
    variants.map(([model, width, weight, blades, engine]) =>
      product(model, "mowers", family, page, en, zh, descEn, descZh, {
        cuttingWidth: width + " mm",
        [engineSpec]: engine,
        remoteRange: "200 m",
        cuttingHeight: "20–200 mm",
        flailBlades: String(blades),
        netWeight: weight + " kg",
      })
    );

  window.apexProducts.push(
    product(
      "AS-224-55", "mowers", "he-224-55", 4,
      "Compact Remote-Control Tracked Mower", "紧凑型汽油遥控履带割草机",
      "Compact 550 mm mower with two straight blades and electric cutting-height adjustment.",
      "紧凑型 550 毫米割草机，配备两片一字平刀，切割高度可电动调节。",
      { cuttingWidth: "550 mm", engine: "224 cc", remoteRange: "200 m", cuttingHeight: "10–150 mm", netWeight: "134 kg" }
    ),
    product(
      "AS-608-90", "mowers", "he-608-90", 5,
      "All-Terrain Remote-Control Tracked Mower", "汽油越野遥控履带割草机",
      "Tracked 900 mm mower with a 22 hp engine and an electrically adjustable cutting deck.",
      "900 毫米履带割草机，搭载 22 马力发动机，切割高度可电动调节。",
      { cuttingWidth: "900 mm", enginePower: "22 hp", remoteRange: "200 m", cuttingHeight: "10–200 mm", engine: "608 cc", netWeight: "300 kg" }
    ),
    ...flail(
      "he-diesel-series", 6,
      "Diesel Remote-Control Flail Mower", "柴油遥控连枷割草机",
      "Tracked flail mower with adjustable cutting height and two diesel engine options.",
      "履带式连枷割草机，切割高度可调，有两种柴油发动机可选。",
      [
        ["AS-192-80", 800, 334, 32, "192F · 8.6 kW"],
        ["AS-195-100", 1000, 348, 40, "195F · 9.2 kW"],
        ["AS-195-120", 1200, 352, 48, "195F · 9.2 kW"],
      ], "engineOptions"
    ),
    ...flail(
      "he-459-series", 8,
      "459 Series Gasoline Flail Mower", "459 系列汽油遥控连枷割草机",
      "Remote-control tracked flail mower with a 459 gasoline engine rated at 10 kW.",
      "履带式遥控连枷割草机，搭载 10 千瓦 459 汽油发动机。",
      [
        ["AS-459-80", 800, 322, 32, "459 · 10 kW"],
        ["AS-459-100", 1000, 332, 40, "459 · 10 kW"],
        ["AS-459-120", 1200, 342, 48, "459 · 10 kW"],
      ], "engine"
    ),
    ...flail(
      "he-764-series", 9,
      "764 Series Gasoline Flail Mower", "764 系列汽油遥控连枷割草机",
      "Remote-control tracked flail mower with a 764 gasoline engine rated at 18 kW.",
      "履带式遥控连枷割草机，搭载 18 千瓦 764 汽油发动机。",
      [
        ["AS-764-80", 800, 344, 32, "764 · 18 kW"],
        ["AS-764-100", 1000, 350, 40, "764 · 18 kW"],
        ["AS-764-120", 1200, 356, 48, "764 · 18 kW"],
      ], "engine"
    ),
    product(
      "AS-ZT155", "mowers", "he-zt155", 10,
      "Water-Cooled Diesel Tracked Mower", "ZT155 水冷柴油遥控割草机",
      "Remote-control tracked mower with a water-cooled diesel engine and a hydraulically lifted 1,000 mm deck.",
      "履带式遥控割草机，采用水冷柴油发动机与 1,000 毫米液压升降割台。",
      { cuttingWidth: "1,000 mm", cuttingHeight: "5–400 mm", remoteRange: "≤200 m" }
    ),
    product(
      "AS-1105", "mowers", "he-1105", 11,
      "Water-Cooled Diesel Flail Mower", "1105 水冷柴油遥控割草机",
      "Hydraulic deck lift and two cutting widths for orchards, weeds and overgrown ground.",
      "配置液压升降割台，可选两种切割宽度，适用于果园管理、杂草清理和拓荒。",
      { cuttingWidth: "1,000 / 1,200 mm", cuttingHeight: "5–400 mm", remoteRange: "≤200 m", engine: "1105 / ZT155" }
    ),
    product(
      "AS-1102", "mowers", "he-1102", 13,
      "Multifunction Tracked Mower & Tiller", "多功能履带式旋耕割草机",
      "Tool carrier for mowing, shredding, tilling and ditching with interchangeable implements.",
      "可更换作业部件，支持割草、粉碎、旋耕和开沟。",
      { cuttingWidth: "800 mm", enginePower: "13 kW", remoteRange: "400 m", tilledWidth: "900 mm", tilledDepth: "130–250 mm", ditchWidth: "260 mm", ditchDepth: "200–300 mm", netWeight: "500 kg" }
    ),
    product(
      "AS-196-60", "snow", "he-196-60", 15,
      "600 mm Remote-Control Snow Blower", "600 毫米遥控履带抛雪机",
      "Tracked snow blower with a 600 mm clearing width, four spiral blades and a 10 m throw distance.",
      "履带式抛雪机，除雪宽度 600 毫米，配备四片螺旋刀，抛雪射程 10 米。",
      { snowWidth: "600 mm", throwDistance: "10 m", enginePower: "4.8 kW", snowDepth: "30–500 mm", engine: "196", augerBlades: "4", remoteRange: "200 m", netWeight: "194 kg" }
    ),
    product(
      "AS-420-100", "snow", "he-420-100", 16,
      "1,000 mm Remote-Control Snow Blower", "1,000 毫米遥控履带抛雪机",
      "Tracked snow blower with a 1,000 mm clearing width, six spiral blades and a 15 m throw distance.",
      "履带式抛雪机，除雪宽度 1,000 毫米，配备六片螺旋刀，抛雪射程 15 米。",
      { snowWidth: "1,000 mm", throwDistance: "15 m", enginePower: "9 kW", snowDepth: "30–500 mm", engine: "420", augerBlades: "6", remoteRange: "200 m", netWeight: "278 kg" }
    ),
    product(
      "AS-1102", "attachments", "he-1102-ditching-blade", 13,
      "Ditching Blade", "开沟刀",
      "Interchangeable ditching tool for the AS-1102 multifunction machine.",
      "适用于 AS-1102 多功能主机的可更换开沟部件。",
      { compatibility: "AS-1102", ditchWidth: "260 mm", ditchDepth: "200–300 mm", bladeCount: "10" },
      "he-1102-ditching-blade"
    ),
    product(
      "AS-1102", "attachments", "he-1102-weeding-wheel", 13,
      "Weeding Wheel", "除草轮",
      "Interchangeable weeding wheel for the AS-1102 multifunction machine.",
      "适用于 AS-1102 多功能主机的可更换除草轮。",
      { compatibility: "AS-1102" }, "he-1102-weeding-wheel"
    ),
    product(
      "AS-1102", "attachments", "he-1102-backfill-attachment", 13,
      "Backfilling Attachment", "回填器",
      "Interchangeable backfilling tool for the AS-1102 multifunction machine.",
      "适用于 AS-1102 多功能主机的可更换回填部件。",
      { compatibility: "AS-1102" }, "he-1102-backfill-attachment"
    ),
    product(
      "AS-1102", "attachments", "he-1102-rotary-tiller", 13,
      "Rotary Tiller Blade", "旋耕刀",
      "Interchangeable rotary tiller tool for the AS-1102 multifunction machine.",
      "适用于 AS-1102 多功能主机的可更换旋耕部件。",
      { compatibility: "AS-1102", tilledWidth: "900 mm", tilledDepth: "130–250 mm", bladeCount: "24" },
      "he-1102-rotary-tiller"
    ),
  );
})();
