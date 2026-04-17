// 即梦 AI 绘画 - 模板配置
// 只包含模板元数据，不包含提示词（提示词从 prompts 目录动态读取）

const TEMPLATES = [
  {
    id: '01',
    name: '省博建筑摄影师（男孩）',
    category: '男孩',
    style: '新海诚动画电影风格',
    buildingRef: 'https://pic1.imgdb.cn/item/69ddb3a21395de9438ab7508.png',
    characterRef: 'https://pic1.imgdb.cn/item/69d0be5d53a4002eed6acfa6.png',
    examples: {
      '1:1': 'output/examples/template_01_1-1.jpg',
      '3:4': 'output/examples/template_01_3-4.jpg',
      '4:3': 'output/examples/template_01_4-3.jpg'
    }
  },
  
  {
    id: '02',
    name: '玉雕鸡·磕牙少年',
    category: '男孩',
    style: '皮克斯 3D 动画风格',
    buildingRef: 'https://pic1.imgdb.cn/item/69d0be5d53a4002eed6acfa6.png',
    characterRef: 'https://pic1.imgdb.cn/item/69d4aab1cfae5fcb267a027e.jpg',
    examples: {
      '1:1': 'output/examples/template_02_1-1.jpg',
      '3:4': 'output/examples/template_02_3-4.jpg',
      '4:3': 'output/examples/template_02_4-3.jpg'
    }
  },
  
  {
    id: '03',
    name: '象牙球·数晕少年',
    category: '男孩',
    style: '日式职人动漫风格',
    buildingRef: 'https://pic1.imgdb.cn/item/69d0be5d53a4002eed6acfa6.png',
    characterRef: 'https://pic1.imgdb.cn/item/69dc5aeee972b74d7847d35f.jpg',
    examples: {
      '1:1': 'output/examples/template_03_1-1.jpg',
      '3:4': 'output/examples/template_03_3-4.jpg',
      '4:3': 'output/examples/template_03_4-3.jpg'
    }
  },
  
  {
    id: '04',
    name: '省博建筑摄影师（女孩）',
    category: '女孩',
    style: '新海诚动画电影风格',
    buildingRef: 'https://pic1.imgdb.cn/item/69ddb3a21395de9438ab7508.png',
    characterRef: 'https://pic1.imgdb.cn/item/69d0be5e53a4002eed6acfa7.png',
    examples: {
      '1:1': 'output/examples/template_04_1-1.jpg',
      '3:4': 'output/examples/template_04_3-4.jpg',
      '4:3': 'output/examples/template_04_4-3.jpg'
    }
  },
  
  {
    id: '05',
    name: '玉雕鸡·甜笑女孩',
    category: '女孩',
    style: '吉卜力工作室动画风格',
    buildingRef: 'https://pic1.imgdb.cn/item/69d0be5e53a4002eed6acfa7.png',
    characterRef: 'https://pic1.imgdb.cn/item/69d4aab1cfae5fcb267a027e.jpg',
    examples: {
      '1:1': 'output/examples/template_05_1-1.jpg',
      '3:4': 'output/examples/template_05_3-4.jpg',
      '4:3': 'output/examples/template_05_4-3.jpg'
    }
  },
  
  {
    id: '06',
    name: '涂鸦墙·女孩与涂鸦',
    category: '女孩',
    style: '街头涂鸦艺术风格',
    buildingRef: 'https://pic1.imgdb.cn/item/69d0be5e53a4002eed6acfa7.png',
    characterRef: 'https://pic1.imgdb.cn/item/69d0be5e53a4002eed6acfa7.png',
    examples: {
      '1:1': 'output/examples/template_06_1-1.jpg',
      '3:4': 'output/examples/template_06_3-4.jpg',
      '4:3': 'output/examples/template_06_4-3.jpg'
    }
  },
  
  {
    id: '07',
    name: '省博·小小建筑师',
    category: '多人',
    style: '新海诚动画电影风格',
    buildingRef: 'https://pic1.imgdb.cn/item/69ddb3a21395de9438ab7508.png',
    characterRef: 'https://pic1.imgdb.cn/item/69d0be5e53a4002eed6acfa8.png',
    examples: {
      '1:1': 'output/examples/template_07_1-1.jpg',
      '3:4': 'output/examples/template_07_3-4.jpg',
      '4:3': 'output/examples/template_07_4-3.jpg'
    }
  },
  
  {
    id: '08',
    name: '玉雕鸡·美食评论家',
    category: '多人',
    style: '皮克斯 3D 动画风格',
    buildingRef: 'https://pic1.imgdb.cn/item/69d0be5e53a4002eed6acfa8.png',
    characterRef: 'https://pic1.imgdb.cn/item/69d4aab1cfae5fcb267a027e.jpg',
    examples: {
      '1:1': 'output/examples/template_08_1-1.jpg',
      '3:4': 'output/examples/template_08_3-4.jpg',
      '4:3': 'output/examples/template_08_4-3.jpg'
    }
  },
  
  {
    id: '09',
    name: '象牙球·工艺讨论',
    category: '多人',
    style: '日式职人动漫风格',
    buildingRef: 'https://pic1.imgdb.cn/item/69d0be5e53a4002eed6acfa8.png',
    characterRef: 'https://pic1.imgdb.cn/item/69dc5aeee972b74d7847d35f.jpg',
    examples: {
      '1:1': 'output/examples/template_09_1-1.jpg',
      '3:4': 'output/examples/template_09_3-4.jpg',
      '4:3': 'output/examples/template_09_4-3.jpg'
    }
  },
  
  {
    id: '10',
    name: '省博建筑摄影师（男士）',
    category: '男士',
    style: '张艺谋电影风格',
    buildingRef: 'https://pic1.imgdb.cn/item/69ddb3a21395de9438ab7508.png',
    characterRef: 'https://pic1.imgdb.cn/item/69d7372c15908d0c2fa82c5c.png',
    examples: {
      '1:1': 'output/examples/template_10_1-1.jpg',
      '3:4': 'output/examples/template_10_3-4.jpg',
      '4:3': 'output/examples/template_10_4-3.jpg'
    }
  },
  
  {
    id: '11',
    name: '省博展厅·文物欣赏',
    category: '男士',
    style: '张艺谋电影风格',
    buildingRef: 'https://pic1.imgdb.cn/item/69d7372c15908d0c2fa82c5c.png',
    characterRef: 'https://pic1.imgdb.cn/item/69d7372c15908d0c2fa82c5c.png',
    examples: {
      '1:1': 'output/examples/template_11_1-1.jpg',
      '3:4': 'output/examples/template_11_3-4.jpg',
      '4:3': 'output/examples/template_11_4-3.jpg'
    }
  },
  
  {
    id: '12',
    name: '工艺工作室·玉雕观赏',
    category: '男士',
    style: '王家卫电影风格',
    buildingRef: 'https://pic1.imgdb.cn/item/69d7372c15908d0c2fa82c5c.png',
    characterRef: 'https://pic1.imgdb.cn/item/69d7372c15908d0c2fa82c5c.png',
    examples: {
      '1:1': 'output/examples/template_12_1-1.jpg',
      '3:4': 'output/examples/template_12_3-4.jpg',
      '4:3': 'output/examples/template_12_4-3.jpg'
    }
  },
  
  {
    id: '13',
    name: '省博建筑摄影师（女士）',
    category: '女士',
    style: '侯孝贤电影风格',
    buildingRef: 'https://pic1.imgdb.cn/item/69ddb3a21395de9438ab7508.png',
    characterRef: 'https://pic1.imgdb.cn/item/69d7372c15908d0c2fa82c5d.png',
    examples: {
      '1:1': 'output/examples/template_13_1-1.jpg',
      '3:4': 'output/examples/template_13_3-4.jpg',
      '4:3': 'output/examples/template_13_4-3.jpg'
    }
  },
  
  {
    id: '14',
    name: '工艺工作室·广彩瓷绘制',
    category: '女士',
    style: '侯孝贤电影风格',
    buildingRef: 'https://pic1.imgdb.cn/item/69d7372c15908d0c2fa82c5d.png',
    characterRef: 'https://pic1.imgdb.cn/item/69d7372c15908d0c2fa82c5d.png',
    examples: {
      '1:1': 'output/examples/template_14_1-1.jpg',
      '3:4': 'output/examples/template_14_3-4.jpg',
      '4:3': 'output/examples/template_14_4-3.jpg'
    }
  },
  
  {
    id: '15',
    name: '书房·端砚研磨',
    category: '女士',
    style: '李安电影风格',
    buildingRef: 'https://pic1.imgdb.cn/item/69d7372c15908d0c2fa82c5d.png',
    characterRef: 'https://pic1.imgdb.cn/item/69d7372c15908d0c2fa82c5d.png',
    examples: {
      '1:1': 'output/examples/template_15_1-1.jpg',
      '3:4': 'output/examples/template_15_3-4.jpg',
      '4:3': 'output/examples/template_15_4-3.jpg'
    }
  }
];

const CATEGORIES = ['男孩', '女孩', '多人', '男士', '女士'];
const RATIOS = ['1:1', '3:4', '4:3'];
const RATIO_INFO = {
  '1:1': { name: '正方形', desc: '适合圆形纪念币、徽章等' },
  '3:4': { name: '竖版', desc: '适合手机壁纸、海报等' },
  '4:3': { name: '横版', desc: '适合横向卡片、明信片等' }
};
