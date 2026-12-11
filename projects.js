const projects = [
  {
    "id": "fan",
    "group": "ai-ad",
    "title": "风扇",
    "category": "AI 广告视频",
    "images": [],
    "video": "media/fan.mp4",
    "duration": 15,
    "portrait": false,
    "cover": "media/fan-cover.webp"
  },
  {
    "id": "cassava-ad",
    "group": "ai-ad",
    "title": "木薯猫砂广告",
    "category": "AI 广告视频",
    "images": [],
    "video": "media/cassava-ad.mp4",
    "duration": 15,
    "portrait": false,
    "cover": "media/cassava-ad-cover.webp"
  },
  {
    "id": "park",
    "group": "campaign",
    "title": "园林设计",
    "category": "抖音竞价",
    "images": [
      {
        "src": "media/park-1.webp",
        "width": 451,
        "height": 9000
      }
    ],
    "video": "media/park.mp4",
    "duration": 70,
    "portrait": false,
    "cover": "media/park-cover.webp"
  },
  {
    "id": "motor",
    "group": "ai-page",
    "title": "工业电机",
    "category": "AI 营销页",
    "images": [
      {
        "src": "media/motor-1.webp",
        "width": 981,
        "height": 9000
      }
    ],
    "cover": "media/motor-cover.webp"
  },
  {
    "id": "chair",
    "group": "render",
    "title": "电竞椅",
    "category": "建模渲染",
    "images": [
      {
        "src": "media/chair-1.webp",
        "width": 1280,
        "height": 720
      },
      {
        "src": "media/chair-2.webp",
        "width": 323,
        "height": 9000
      }
    ],
    "cover": "media/chair-cover.webp"
  },
  {
    "id": "optical",
    "group": "export",
    "title": "鸿晨光学",
    "category": "外贸视频",
    "images": [
      {
        "src": "media/optical-1.webp",
        "width": 1280,
        "height": 720
      }
    ],
    "video": "media/optical.mp4",
    "duration": 63,
    "portrait": true,
    "cover": "media/optical-cover.webp"
  },
  {
    "id": "city",
    "group": "ai-ad",
    "title": "城市全景",
    "category": "AI 广告视频",
    "images": [],
    "video": "media/city.mp4",
    "duration": 15,
    "portrait": false,
    "cover": "media/city-cover.webp"
  },
  {
    "id": "comic",
    "group": "ai-comic",
    "title": "AI 漫剧",
    "category": "AI 漫剧",
    "images": [],
    "video": "media/comic.mp4",
    "duration": 47,
    "portrait": false,
    "cover": "media/comic-cover.webp"
  },
  {
    "id": "comic-action",
    "group": "ai-comic",
    "title": "AI 漫剧 · 动作场景",
    "category": "AI 漫剧",
    "images": [],
    "video": "media/comic-action.mp4",
    "duration": 36,
    "portrait": false,
    "cover": "media/comic-action-cover.webp"
  },
  {
    "id": "motion-m",
    "group": "ai-ad",
    "title": "M 动画视频",
    "category": "AI 广告视频",
    "images": [],
    "video": "media/motion-m.mp4",
    "duration": 49,
    "portrait": true,
    "cover": "media/motion-m-cover.webp"
  },
  {
    "id": "solar-insect-lamp",
    "group": "ai-page",
    "title": "频振式太阳能杀虫灯",
    "category": "AI 营销页",
    "images": [
      {
        "src": "media/solar-insect-lamp-1.webp",
        "width": 867,
        "height": 16000
      }
    ],
    "cover": "media/solar-insect-lamp-cover.webp"
  },
  {
    "id": "laser-protection-lens",
    "group": "ai-page",
    "title": "激光保护镜片",
    "category": "AI 营销页",
    "images": [
      {
        "src": "media/laser-protection-lens-1.webp",
        "width": 790,
        "height": 13483
      }
    ],
    "cover": "media/laser-protection-lens-cover.webp"
  },
  {
    "id": "cassava-page",
    "group": "ai-page",
    "title": "木薯猫砂",
    "category": "AI 营销页",
    "images": [
      {
        "src": "media/cassava-page-1.webp",
        "width": 732,
        "height": 9000
      }
    ],
    "cover": "media/cassava-page-cover.webp"
  },
  {
    "id": "sculpture",
    "group": "ai-page",
    "title": "玻璃钢雕塑",
    "category": "AI 营销页",
    "images": [
      {
        "src": "media/sculpture-1.webp",
        "width": 577,
        "height": 9000
      }
    ],
    "cover": "media/sculpture-cover.webp"
  },
  {
    "id": "filter-press",
    "group": "ai-page",
    "title": "板框压滤机",
    "category": "AI 营销页",
    "images": [
      {
        "src": "media/filter-press-1.webp",
        "width": 749,
        "height": 9000
      }
    ],
    "cover": "media/filter-press-cover.webp"
  },
  {
    "id": "floor-drain",
    "group": "campaign",
    "title": "金凯达地漏",
    "category": "抖音竞价",
    "images": [
      {
        "src": "media/floor-drain-1.webp",
        "width": 570,
        "height": 9000
      }
    ],
    "video": "media/floor-drain.mp4",
    "duration": 107,
    "portrait": false,
    "cover": "media/floor-drain-cover.webp"
  },
  {
    "id": "flowmeter",
    "group": "campaign",
    "title": "紧凑型涡街流量计",
    "category": "抖音竞价",
    "images": [
      {
        "src": "media/flowmeter-1.webp",
        "width": 1125,
        "height": 3699
      }
    ],
    "video": "media/flowmeter.mp4",
    "duration": 39,
    "portrait": true,
    "cover": "media/flowmeter-cover.webp"
  },
  {
    "id": "custom-home",
    "group": "campaign",
    "title": "全屋定制",
    "category": "抖音竞价",
    "images": [
      {
        "src": "media/custom-home-1.webp",
        "width": 736,
        "height": 9000
      }
    ],
    "cover": "media/custom-home-cover.webp"
  },
  {
    "id": "robot",
    "group": "campaign",
    "title": "送餐机器人",
    "category": "抖音竞价",
    "images": [
      {
        "src": "media/robot-1.webp",
        "width": 631,
        "height": 9000
      }
    ],
    "video": "media/robot.mp4",
    "duration": 48,
    "portrait": true,
    "cover": "media/robot-cover.webp"
  },
  {
    "id": "parking",
    "group": "campaign",
    "title": "停车场设计",
    "category": "抖音竞价",
    "images": [
      {
        "src": "media/parking-1.webp",
        "width": 513,
        "height": 9000
      }
    ],
    "video": "media/parking.mp4",
    "duration": 39,
    "portrait": false,
    "cover": "media/parking-cover.webp"
  },
  {
    "id": "trade-software",
    "group": "campaign",
    "title": "外贸软件",
    "category": "抖音竞价",
    "images": [
      {
        "src": "media/trade-software-1.webp",
        "width": 973,
        "height": 9000
      }
    ],
    "video": "media/trade-software.mp4",
    "duration": 66,
    "portrait": true,
    "cover": "media/trade-software-cover.webp"
  },
  {
    "id": "lighting",
    "group": "campaign",
    "title": "宜美照明",
    "category": "抖音竞价",
    "images": [
      {
        "src": "media/lighting-1.webp",
        "width": 750,
        "height": 8682
      }
    ],
    "video": "media/lighting.mp4",
    "duration": 43,
    "portrait": true,
    "cover": "media/lighting-cover.webp"
  },
  {
    "id": "erp",
    "group": "campaign",
    "title": "ERP 管理系统",
    "category": "抖音竞价",
    "images": [
      {
        "src": "media/erp-1.webp",
        "width": 460,
        "height": 4063
      }
    ],
    "video": "media/erp.mp4",
    "duration": 49,
    "portrait": true,
    "cover": "media/erp-cover.webp"
  },
  {
    "id": "checkout",
    "group": "render",
    "title": "收银台",
    "category": "建模渲染",
    "images": [
      {
        "src": "media/checkout-1.webp",
        "width": 1280,
        "height": 720
      }
    ],
    "cover": "media/checkout-cover.webp"
  },
  {
    "id": "render-studies",
    "group": "render",
    "title": "建模渲染图集",
    "category": "建模渲染",
    "images": [
      {
        "src": "media/render-studies-1.webp",
        "width": 750,
        "height": 1360
      },
      {
        "src": "media/render-studies-2.webp",
        "width": 1280,
        "height": 1280
      },
      {
        "src": "media/render-studies-3.webp",
        "width": 1280,
        "height": 1280
      },
      {
        "src": "media/render-studies-4.webp",
        "width": 1280,
        "height": 1280
      },
      {
        "src": "media/render-studies-5.webp",
        "width": 1280,
        "height": 1280
      },
      {
        "src": "media/render-studies-6.webp",
        "width": 1280,
        "height": 720
      }
    ],
    "cover": "media/render-studies-cover.webp"
  },
  {
    "id": "feed-cleaning-franchise",
    "group": "feed-video",
    "title": "清洁类产品招商加盟",
    "category": "信息流视频",
    "images": [],
    "video": "media/feed-cleaning-franchise.mp4",
    "duration": 63,
    "portrait": true,
    "cover": "media/feed-cleaning-franchise-cover.webp"
  },
  {
    "id": "feed-media-franchise",
    "group": "feed-video",
    "title": "招商加盟新媒体",
    "category": "信息流视频",
    "images": [],
    "video": "media/feed-media-franchise.mp4",
    "duration": 45,
    "portrait": true,
    "cover": "media/feed-media-franchise-cover.webp"
  },
  {
    "id": "feed-feizhuo",
    "group": "feed-video",
    "title": "飞卓",
    "category": "信息流视频",
    "images": [],
    "video": "media/feed-feizhuo.mp4",
    "duration": 27,
    "portrait": true,
    "cover": "media/feed-feizhuo-cover.webp"
  },
  {
    "id": "feed-colorimeter",
    "group": "feed-video",
    "title": "爱色丽色差仪",
    "category": "信息流视频",
    "images": [],
    "video": "media/feed-colorimeter.mp4",
    "duration": 28,
    "portrait": true,
    "cover": "media/feed-colorimeter-cover.webp"
  },
  {
    "id": "feed-lawyer",
    "group": "feed-video",
    "title": "定当律师口播",
    "category": "信息流视频",
    "images": [],
    "video": "media/feed-lawyer.mp4",
    "duration": 22,
    "portrait": true,
    "cover": "media/feed-lawyer-cover.webp"
  },
  {
    "id": "feed-jinchangsheng",
    "group": "feed-video",
    "title": "晋昌盛",
    "category": "信息流视频",
    "images": [],
    "video": "media/feed-jinchangsheng.mp4",
    "duration": 55,
    "portrait": true,
    "cover": "media/feed-jinchangsheng-cover.webp"
  },
  {
    "id": "feed-outdoor-lighting",
    "group": "feed-video",
    "title": "户外照明",
    "category": "信息流视频",
    "images": [],
    "video": "media/feed-outdoor-lighting.mp4",
    "duration": 30,
    "portrait": true,
    "cover": "media/feed-outdoor-lighting-cover.webp"
  },
  {
    "id": "feed-processing-equipment",
    "group": "feed-video",
    "title": "加工设备处理",
    "category": "信息流视频",
    "images": [],
    "video": "media/feed-processing-equipment.mp4",
    "duration": 54,
    "portrait": true,
    "cover": "media/feed-processing-equipment-cover.webp"
  },
  {
    "id": "feed-nonmetal-welding",
    "group": "feed-video",
    "title": "非金属焊接",
    "category": "信息流视频",
    "images": [],
    "video": "media/feed-nonmetal-welding.mp4",
    "duration": 53,
    "portrait": true,
    "cover": "media/feed-nonmetal-welding-cover.webp"
  },
  {
    "id": "feed-dayue-laser",
    "group": "feed-video",
    "title": "大粤激光",
    "category": "信息流视频",
    "images": [],
    "video": "media/feed-dayue-laser.mp4",
    "duration": 77,
    "portrait": true,
    "cover": "media/feed-dayue-laser-cover.webp"
  }
];
