(() => {
  const labels = {
    width: ["Cutting width", "割草宽度"],
    height: ["Cutting height", "留草高度"],
    power: ["Engine output", "发动机功率"],
    deckPower: ["Cutting deck power", "割台功率"],
    voltage: ["Battery voltage", "电池电压"],
    maxSlope: ["Rated climbing angle", "画册标称爬坡角度"],
    remote: ["Remote control range", "遥控距离"],
    speed: ["Travel speed", "行驶速度"],
    capacity: ["Rated productivity", "画册标称作业效率"],
    runtime: ["Approximate runtime", "参考工作时间"],
    tank: ["Fuel tank", "燃油箱容积"],
    weight: ["Machine weight", "整机重量"],
    size: ["Dimensions", "机器外形尺寸"]
  };

  const variants = [
    {
      slug: "500-wheeled",
      model: "500 Wheeled",
      name: { en: "Wheeled Lawn Mower", zh: "500 轮式遥控割草机" },
      description: {
        en: "A 500 mm remote-controlled mower with four-wheel drive, pneumatic off-road tires and a fixed cutting height.",
        zh: "500 mm 轮式遥控割草机，采用四轮驱动和充气越野轮胎，留草高度固定。"
      },
      specs: {
        width: "500 mm", height: "45 mm", power: "9 hp", maxSlope: "35°",
        remote: "500 m", speed: "0–6 km/h", capacity: "≤3,000 m²/h",
        tank: "1.4 L", weight: "95 kg", size: "1,100 × 800 × 450 mm"
      }
    },
    {
      slug: "550-tracked",
      model: "550 Tracked",
      name: { en: "Tracked Lawn Mower", zh: "550 履带式遥控割草机" },
      description: {
        en: "A tracked hybrid mower with a 550 mm deck, a 9.5 hp engine and electric cutting-height adjustment.",
        zh: "550 mm 履带式油电混合割草机，配备 9.5 马力发动机，留草高度可电动调节。"
      },
      specs: {
        width: "550 mm", height: "10–200 mm", power: "9.5 hp", maxSlope: "50°",
        remote: "500 m", speed: "0–4 km/h", capacity: "≤2,200 m²/h",
        tank: "1.4 L", weight: "153 kg", size: "940 × 940 × 550 mm"
      }
    },
    {
      slug: "550-tracked-simple",
      model: "550 Tracked Simple",
      name: { en: "Tracked Lawn Mower, Simple Version", zh: "550 履带式遥控割草机（简易款）" },
      description: {
        en: "The open-body 550 mm tracked mower has a 9.5 hp engine and an electrically adjustable cutting height.",
        zh: "550 mm 开放机身履带割草机，配备 9.5 马力发动机，留草高度可电动调节。"
      },
      specs: {
        width: "550 mm", height: "10–200 mm", power: "9.5 hp", maxSlope: "50°",
        remote: "500 m", speed: "0–4 km/h", capacity: "≤2,200 m²/h",
        tank: "1.4 L", weight: "153 kg", size: "940 × 940 × 550 mm"
      }
    },
    {
      slug: "800-tracked",
      model: "800 Tracked",
      name: { en: "Tracked Lawn Mower", zh: "800 履带式遥控割草机" },
      description: {
        en: "An 800 mm tracked hybrid mower with a 16 hp engine, rubber tracks and electric cutting-height adjustment.",
        zh: "800 mm 履带式油电混合割草机，配备 16 马力发动机和橡胶履带，留草高度可电动调节。"
      },
      specs: {
        width: "800 mm", height: "10–200 mm", power: "16 hp", maxSlope: "50°",
        remote: "500 m", speed: "0–4 km/h", capacity: "≤3,200 m²/h",
        tank: "9 L", weight: "240 kg", size: "1,100 × 1,180 × 580 mm"
      }
    },
    {
      slug: "1000-tracked",
      model: "1000 Tracked",
      name: { en: "Tracked Lawn Mower", zh: "1000 履带式遥控割草机" },
      description: {
        en: "A 1,000 mm tracked mower with a 22 hp engine, electric cutting-height adjustment and a 12 L fuel tank.",
        zh: "1,000 mm 履带式遥控割草机，配备 22 马力发动机和 12 L 油箱，留草高度可电动调节。"
      },
      specs: {
        width: "1,000 mm", height: "10–200 mm", power: "22 hp", maxSlope: "50°",
        remote: "500 m", speed: "0–4 km/h", capacity: "≤4,000 m²/h",
        tank: "12 L", weight: "280 kg", size: "1,100 × 1,380 × 580 mm"
      }
    },
    {
      slug: "800-tank",
      model: "800 Tracked Tank",
      name: { en: "Tracked Tank Lawn Mower", zh: "800 履带式坦克割草机" },
      description: {
        en: "An 800 mm mower with wide rubber crawler tracks for traction on wet fields, slopes and uneven ground.",
        zh: "800 mm 坦克式割草机，采用加宽橡胶履带，适合湿地、坡地和不平整地面。"
      },
      specs: {
        width: "800 mm", height: "10–200 mm", power: "16 hp", maxSlope: "60°",
        remote: "500 m", speed: "0–6 km/h", capacity: "≤4,800 m²/h",
        tank: "9 L", weight: "300 kg", size: "1,450 × 1,330 × 700 mm"
      }
    },
    {
      slug: "1000-tank",
      model: "1000 Tracked Tank",
      name: { en: "Tracked Tank Lawn Mower", zh: "1000 履带式坦克割草机" },
      description: {
        en: "A 1,000 mm wide-track mower with electric cutting-height adjustment. The catalog lists 22, 25 and 27 hp options.",
        zh: "1,000 mm 加宽履带割草机，留草高度可电动调节。画册列有 22、25 和 27 马力版本。"
      },
      specs: {
        width: "1,000 mm", height: "10–200 mm", power: "22 / 25 / 27 hp", maxSlope: "60°",
        remote: "500 m", speed: "0–6 km/h", capacity: "≤6,000 m²/h",
        tank: "12 L", weight: "340 kg", size: "1,550 × 1,530 × 700 mm"
      }
    },
    {
      slug: "1200-tank",
      model: "1200 Tracked Tank",
      name: { en: "Tracked Tank Lawn Mower", zh: "1200 履带式坦克割草机" },
      description: {
        en: "The wide-track tank mower with a 1,200 mm twin-blade cutting deck and electric cutting-height adjustment.",
        zh: "加宽履带坦克式割草机，配备 1,200 mm 双刀割台，留草高度可电动调节。"
      },
      specs: {
        width: "1,200 mm", height: "10–200 mm", power: "22 / 25 / 27 hp", maxSlope: "60°",
        remote: "500 m", speed: "0–6 km/h", capacity: "≤7,200 m²/h",
        tank: "12 L", weight: "370 kg", size: "1,650 × 1,730 × 700 mm"
      }
    },
    {
      slug: "800-shredder",
      model: "800 Shredder",
      name: { en: "Remote-Controlled Grass Shredder", zh: "800 遥控甩刀碎草机" },
      description: {
        en: "An 800 mm flail mower with hydraulic deck lift and throttle adjustment from the remote control.",
        zh: "800 mm 甩刀式碎草机，割台可液压升降，支持遥控调节油门。"
      },
      specs: {
        width: "800 mm", height: "10–280 mm", power: "13 hp", maxSlope: "50°",
        remote: "500 m", speed: "0–6 km/h", capacity: "≤4,800 m²/h",
        tank: "5.5 L", weight: "350 kg", size: "1,600 × 950 × 800 mm"
      }
    },
    {
      slug: "1000-shredder",
      model: "1000 Shredder",
      name: { en: "Remote-Controlled Grass Shredder", zh: "1000 遥控甩刀碎草机" },
      description: {
        en: "A 1,000 mm flail mower with hydraulic deck lift. The catalog lists 13 and 25 hp options.",
        zh: "1,000 mm 甩刀式碎草机，割台可液压升降。画册列有 13 和 25 马力版本。"
      },
      specs: {
        width: "1,000 mm", height: "10–280 mm", power: "13 / 25 hp", maxSlope: "50°",
        remote: "500 m", speed: "0–6 km/h", capacity: "≤6,000 m²/h",
        tank: "5.5 L", weight: "390 kg", size: "1,700 × 1,200 × 800 mm"
      }
    },
    {
      slug: "1200-shredder",
      model: "1200 Shredder",
      name: { en: "Remote-Controlled Grass Shredder", zh: "1200 遥控甩刀碎草机" },
      description: {
        en: "A 1,200 mm flail mower for general-purpose grass cutting on larger properties, with a hydraulically lifted deck.",
        zh: "1,200 mm 甩刀式碎草机，配备液压升降割台，适合较大场地的日常割草作业。"
      },
      specs: {
        width: "1,200 mm", height: "10–280 mm", power: "13 / 25 hp", maxSlope: "50°",
        remote: "500 m", speed: "0–6 km/h", capacity: "≤6,000 m²/h",
        tank: "5.5 L", weight: "440 kg", size: "1,700 × 1,400 × 800 mm"
      }
    },
    {
      slug: "550-electric",
      model: "550 Electric",
      name: { en: "Electric Tracked Lawn Mower", zh: "550 电动遥控割草机" },
      description: {
        en: "A battery-powered tracked mower with a 550 mm cutting width and a 1.2 kW brushless cutting motor.",
        zh: "电池驱动的 550 mm 履带式割草机，配备 1.2 kW 无刷割台电机。"
      },
      specs: {
        width: "550 mm", height: "10–150 mm", deckPower: "1.2 kW", voltage: "48 V",
        maxSlope: "35°", remote: "500 m", speed: "0–6 km/h", capacity: "≤3,000 m²/h",
        runtime: "3 h", weight: "130 kg", size: "940 × 940 × 500 mm"
      }
    },
    {
      slug: "800-electric",
      model: "800 Electric",
      name: { en: "Electric Grass Mower", zh: "800 电动遥控割草机" },
      description: {
        en: "A battery-powered 800 mm grass mower with a 4 kW brushless cutting motor and a hydraulic deck lift.",
        zh: "电池驱动的 800 mm 割草机，配备 4 kW 无刷割台电机和液压升降割台。"
      },
      specs: {
        width: "800 mm", height: "10–280 mm", deckPower: "4 kW", voltage: "60 V",
        maxSlope: "50°", remote: "500 m", speed: "0–6 km/h", capacity: "≤4,800 m²/h",
        runtime: "3 h", weight: "320 kg", size: "1,600 × 950 × 800 mm"
      }
    }
  ];

  window.apexProducts.push(...variants.map(({ slug, model, name, description, specs }) => ({
    id: "mower-" + slug,
    category: "mowers",
    model,
    name,
    description,
    image: "assets/products/mowers/" + slug + ".webp",
    specs: Object.entries(specs).map(([label, value]) => {
      const [en, zh] = labels[label];
      return { en, zh, value };
    })
  })));
})();
