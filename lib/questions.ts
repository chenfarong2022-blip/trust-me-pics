/**
 * 图片版：请相信我
 * 真答案是一张图片，普通人拿到白纸
 */

export interface ImageQuestion {
  imageUrl: string;
  description: string; // for host reference, not shown to players
  hint: string;
}

// 使用 Unsplash 免费图片（可直接访问）
const imageQuestions: ImageQuestion[] = [
  {
    imageUrl: 'https://images.unsplash.com/photo-1551782450-17144efb9c50?w=600',
    description: '一个人在吃西瓜',
    hint: '夏天'
  },
  {
    imageUrl: 'https://images.unsplash.com/photo-1559582798-678dfc71ccd8?w=600',
    description: '一只猫在弹钢琴',
    hint: '音乐'
  },
  {
    imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600',
    description: '一个人在雨中奔跑',
    hint: '天气'
  },
  {
    imageUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600',
    description: '一盘丰盛的早餐',
    hint: '食物'
  },
  {
    imageUrl: 'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?w=600',
    description: '一只狗在看书',
    hint: '动物'
  },
  {
    imageUrl: 'https://images.unsplash.com/photo-1493552152660-f915ab47ae9d?w=600',
    description: '一个人在骑自行车',
    hint: '交通'
  },
  {
    imageUrl: 'https://images.unsplash.com/photo-1512438248247-f0f2a5a8b7f0?w=600',
    description: '一只大象在洗澡',
    hint: '动物'
  },
  {
    imageUrl: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=600',
    description: '一个人在树下睡觉',
    hint: '休息'
  },
  {
    imageUrl: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=600',
    description: '一个人在画画',
    hint: '艺术'
  },
  {
    imageUrl: 'https://images.unsplash.com/photo-1509114397022-ed747cca3f65?w=600',
    description: '一只鸟在杯子里喝水',
    hint: '动物'
  },
  {
    imageUrl: 'https://images.unsplash.com/photo-1474313438662-b2b1a5c5c2b5?w=600',
    description: '一个人在打电话',
    hint: '通讯'
  },
  {
    imageUrl: 'https://images.unsplash.com/photo-1512486130939-2c4f79935e4f?w=600',
    description: '一杯咖啡和一块蛋糕',
    hint: '食物'
  },
  {
    imageUrl: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600',
    description: '一个人在打太极',
    hint: '运动'
  },
  {
    imageUrl: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600',
    description: '一个人在跳舞',
    hint: '艺术'
  },
  {
    imageUrl: 'https://images.unsplash.com/photo-1493552152660-f915ab47ae9d?w=600',
    description: '一个人撑着伞走在街上',
    hint: '天气'
  },
  {
    imageUrl: 'https://images.unsplash.com/photo-1517483000871-1dbf64a6e1c6?w=600',
    description: '一个人在踢足球',
    hint: '运动'
  },
  {
    imageUrl: 'https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?w=600',
    description: '一个人在做饭',
    hint: '食物'
  },
  {
    imageUrl: 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=600',
    description: '一个人在弹吉他',
    hint: '音乐'
  },
  {
    imageUrl: 'https://images.unsplash.com/photo-1472162072942-cd5147eb3902?w=600',
    description: '一只小猫在箱子里',
    hint: '动物'
  },
  {
    imageUrl: 'https://images.unsplash.com/photo-1493863641943-9b68992a8d07?w=600',
    description: '一个人在超市买东西',
    hint: '购物'
  },
  {
    imageUrl: 'https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=600',
    description: '一个人在看日落',
    hint: '自然'
  },
  {
    imageUrl: 'https://images.unsplash.com/photo-1470058869958-2a77ade41c02?w=600',
    description: '一个人在种花',
    hint: '自然'
  },
  {
    imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600',
    description: '一个人在爬山',
    hint: '运动'
  },
  {
    imageUrl: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600',
    description: '一个人在海边跑步',
    hint: '运动'
  },
  {
    imageUrl: 'https://images.unsplash.com/photo-1495579084181-7d43e6e0a30f?w=600',
    description: '一个人在喝茶',
    hint: '食物'
  },
  {
    imageUrl: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=600',
    description: '一个人在雪地里滑雪',
    hint: '运动'
  },
  {
    imageUrl: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600',
    description: '一个人在练瑜伽',
    hint: '运动'
  },
  {
    imageUrl: 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=600',
    description: '一个人在用电脑工作',
    hint: '工作'
  },
  {
    imageUrl: 'https://images.unsplash.com/photo-1476836500065-9d8b38c7c6b7?w=600',
    description: '一个人在拍照',
    hint: '兴趣'
  },
  {
    imageUrl: 'https://images.unsplash.com/photo-1452421822248-d4c2b47f11c8?w=600',
    description: '一个人在写信',
    hint: '通讯'
  },
];

export function getRandomQuestion(): ImageQuestion {
  const index = Math.floor(Math.random() * imageQuestions.length);
  return imageQuestions[index];
}

export function getQuestionByIndex(index: number): ImageQuestion {
  return imageQuestions[index % imageQuestions.length];
}

export { imageQuestions };
